import { hash, object } from "./oss.mjs";
const catalog = "catalog.json";
const files = {
  "cover.jpg": "image/jpeg",
  "preview.mp4": "video/mp4",
  "original.HEIC": "image/heic",
  "original.MOV": "video/quicktime",
};
const albums = ["calm", "east", "space", "minimal", "balance", "ukiyo", "shinHanga", "nouveau", "inkWash", "impressionism", "deco", "bauhaus", "paperCut"];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
class Invalid extends Error {}
function check(ok, message = "请检查壁纸信息、排序和精选日期") {
  if (!ok) throw new Invalid(message);
}
export function validate(doc, previous) {
  check(
    doc.schema === 1 &&
      same(doc.bundled, previous.bundled) &&
      Array.isArray(doc.items),
  );
  const existing = new Map(previous.items.map((i) => [i.id, i]));
  const ids = new Set(doc.items.map((i) => i.id));
  check(
    ids.size === existing.size &&
      doc.items.length === ids.size &&
      Array.isArray(doc.featured) &&
      doc.featured.length === ids.size,
  );
  for (const item of doc.items) {
    const old = existing.get(item.id);
    check(old && same(item.hashes, old.hashes) && item.version === old.version);
    check(
      [
        "landscape",
        "animals",
        "nature",
        "objects",
        "space",
        "abstract",
      ].includes(item.topic),
    );
    check(
      typeof item.dark === "boolean" &&
        typeof item.premium === "boolean" &&
        Number.isFinite(item.focalY) &&
        item.focalY >= 0 &&
        item.focalY <= 1,
    );
    for (const lang of ["zh-Hans", "zh-Hant", "en", "ja"]) {
      const n = item.names?.[lang];
      check(
        typeof n === "string" && n.trim() && n.length <= 100,
        "名称不能为空或超过 100 字",
      );
    }
  }
  check(
    doc.shelves &&
      typeof doc.shelves === "object" &&
      !Array.isArray(doc.shelves),
  );
  for (const [key, row] of [
    ["featured", doc.featured],
    ...Object.entries(doc.shelves),
  ]) {
    check(
      Array.isArray(row) &&
        new Set(row).size === row.length &&
        row.every((id) => ids.has(id)),
    );
    if (key.startsWith("today.")) {
      const day = key.slice(6);
      check(
        /^\d{4}-\d{2}-\d{2}$/.test(day) &&
          Number.isFinite(Date.parse(day)) &&
          new Date(day).toISOString().startsWith(day) &&
          row.length >= 1 &&
          row.length <= 9,
      );
    } else
      check(
        albums.includes(key) || (key === "featured" && row === doc.featured),
      );
  }
  check(
    new TextEncoder().encode(JSON.stringify(doc)).length < 1900000,
    "草稿过大",
  );
}

async function upload(env, form, doc) {
  const id =
    form.get("id") || "live_" + crypto.randomUUID().replaceAll("-", "");
  check(
    typeof id === "string" &&
      /^[A-Za-z0-9_-]{1,64}$/.test(id) &&
      !doc.items.some((x) => x.id === id),
    "ID 重复或无效，请使用字母、数字、下划线或短横线",
  );
  const item = JSON.parse(form.get("item"));
  const shelves = JSON.parse(form.get("shelves"));
  const data = {},
    hashes = {};
  for (const name of Object.keys(files)) {
    const file = form.get(name);
    check(file instanceof File && file.size > 16, "文件不完整");
    data[name] = await file.arrayBuffer();
    hashes[name] = await hash(data[name]);
  }
  const ascii = (bytes) => new TextDecoder("latin1").decode(bytes);
  const heic = ascii(data["original.HEIC"].slice(0, 1048576));
  const movie = data["original.MOV"];
  const mov = ascii(movie.slice(0, 1048576)) + ascii(movie.slice(-1048576));
  const ids = heic.match(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/gi) || [];
  const marker = mov.indexOf("com.apple.quicktime.content.identifier");
  check(
    heic.slice(4, 8) === "ftyp" &&
      mov.slice(4, 8) === "ftyp" &&
      marker >= 0 &&
      ids.some((x) => mov.includes(x, marker)),
    "HEIC 和 MOV 的 Live Photo 标识不匹配",
  );
  check(
    new Uint8Array(data["cover.jpg"])[0] === 255 &&
      ascii(data["preview.mp4"].slice(4, 8)) === "ftyp",
    "预览生成失败",
  );
  const version = (await hash(Object.values(hashes).join(""))).slice(0, 20);
  doc.items.unshift({ ...item, id, hashes, version });
  doc.featured.unshift(id);
  for (const k of shelves) {
    check(albums.includes(k));
    (doc.shelves[k] ??= []).unshift(id);
  }
  validate(doc, doc);
  await Promise.all(
    Object.entries(files).map(async ([name, type]) => {
      const path = id + "/" + version + "/" + name;
      await object(env, path, data[name], type);
      const saved = await object(env, path);
      check(
        (await hash(await saved.arrayBuffer())) === hashes[name],
        "OSS 文件校验失败，请重新导入",
      );
    }),
  );
}

async function handle(request, env, reply) {
  const action = new URL(request.url).pathname.slice("/admin/api/".length);
  if (!["state", "save", "upload", "publish", "discard"].includes(action))
    return reply(404);
  if (request.method !== (action === "state" ? "GET" : "POST"))
    return reply(405);
  const db = env.DB;
  const row = await db
    .prepare("SELECT * FROM wallpaper_studio WHERE id=1")
    .first();
  const live = await object(env, catalog);
  const base = await live.json();
  const baseline = await hash(JSON.stringify(base));
  const revision = row?.revision || baseline;
  const respond = (draft, rev, original = base) =>
    reply(200, {
      base: original,
      draft,
      revision: rev,
      job: { running: false },
    });
  const conflict = () =>
    reply(409, { error: "草稿或线上版本已更新，请刷新后重试" });
  if (action !== "state" && request.headers.get("If-Match") !== revision)
    return conflict();
  if (row?.publishing_until > Date.now())
    return reply(409, { error: "正在发布，请稍后刷新" });
  if (action === "discard") {
    if (
      row &&
      !(
        await db
          .prepare(
            "DELETE FROM wallpaper_studio WHERE id=1 AND revision=? AND publishing_until<=?",
          )
          .bind(revision, Date.now())
          .run()
      ).meta.changes
    )
      return conflict();
    return respond(base, baseline);
  }
  let draft = row ? JSON.parse(row.draft) : structuredClone(base);
  if (row && row.baseline !== baseline) {
    if (same(draft, base)) {
      await db
        .prepare("DELETE FROM wallpaper_studio WHERE id=1 AND revision=?")
        .bind(revision)
        .run();
      return respond(base, baseline);
    }
    return reply(409, { error: "其他工具已更改线上目录，请先核对云端草稿" });
  }
  if (action === "state") return respond(draft, revision);
  const limit = action === "upload" ? 32 * 1024 * 1024 : 2000000;
  check(
    +request.headers.get("Content-Length") > 0 &&
      +request.headers.get("Content-Length") <= limit,
    "请求过大或缺少文件长度",
  );
  if (action === "publish") {
    check(row && (await request.json()).confirm === true, "请确认发布");
    validate(draft, draft);
    const lock = crypto.randomUUID();
    if (
      !(
        await db
          .prepare(
            "UPDATE wallpaper_studio SET publishing_until=?,revision=? WHERE id=1 AND revision=? AND publishing_until<=?",
          )
          .bind(Date.now() + 120000, lock, revision, Date.now())
          .run()
      ).meta.changes
    )
      return conflict();
    try {
      // OSS does not support If-Match on PUT. Recheck under the D1 publishing lock.
      check(
        same(await (await object(env, catalog)).json(), base),
        "线上版本已变更",
      );
      await object(
        env,
        catalog,
        JSON.stringify(draft),
        "application/json",
      );
      check(
        same(await (await object(env, catalog)).json(), draft),
        "目录回读不一致，请刷新核对",
      );
      await db
        .prepare("DELETE FROM wallpaper_studio WHERE id=1 AND revision=?")
        .bind(lock)
        .run();
      return respond(draft, await hash(JSON.stringify(draft)), draft);
    } catch (error) {
      await db
        .prepare(
          "UPDATE wallpaper_studio SET publishing_until=0,revision=? WHERE id=1 AND revision=?",
        )
        .bind(revision, lock)
        .run();
      throw error;
    }
  }
  if (action === "save") {
    const next = await request.json();
    validate(next, draft);
    draft = next;
  } else await upload(env, await request.formData(), draft);
  const next = crypto.randomUUID();
  const result = row
    ? await db
        .prepare(
          "UPDATE wallpaper_studio SET revision=?,draft=? WHERE id=1 AND revision=? AND publishing_until<=?",
        )
        .bind(next, JSON.stringify(draft), revision, Date.now())
        .run()
    : await db
        .prepare(
          "INSERT OR IGNORE INTO wallpaper_studio(id,revision,baseline,draft) VALUES(1,?,?,?)",
        )
        .bind(next, baseline, JSON.stringify(draft))
        .run();
  return result.meta.changes ? respond(draft, next) : conflict();
}
export async function studio(request, env, reply) {
  try {
    return await handle(request, env, reply);
  } catch (error) {
    if (error instanceof Invalid || error instanceof SyntaxError)
      return reply(400, {
        error: error instanceof Invalid ? error.message : "数据格式有误",
      });
    return reply(502, { error: "云端读写失败，请刷新核对后重试" });
  }
}

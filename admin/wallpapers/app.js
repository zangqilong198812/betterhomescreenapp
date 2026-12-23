"use strict";
const $ = (s) => document.querySelector(s);
const svg = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
  star: '<path d="m12 2 3 6.4 7 1-5 5 1.2 7L12 18l-6.2 3.4 1.2-7-5-5 7-1Z"/>',
  crown: '<path d="M4 17 2 6l6 4 4-7 4 7 6-4-2 11ZM5 21h14"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  undo: '<path d="M9 5 3 11l6 6M3 11h11q7 0 7 8"/>',
  upload: '<path d="M12 16V3m-6 6 6-6 6 6M3 15v5h18v-5"/>',
  play: '<path fill="currentColor" d="M5 3v18l15-9Z"/>',
  pause: '<path stroke-width="4" d="M8 4v16M16 4v16"/>',
  edit: '<path d="M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4"/>',
  close: '<path d="M5 5l14 14M19 5 5 19"/>',
  up: '<path d="M6 10l6-6 6 6m-6-6v16"/>',
  down: '<path d="m6 14 6 6 6-6m-6 6V4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/>',
  phone:
    '<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M10 18h4"/>',
  drag: '<path stroke-width="3.2" d="M8 5h.1M16 5h.1M8 12h.1M16 12h.1M8 19h.1M16 19h.1"/>',
  cloud:
    '<path d="M6 19a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1 0 9ZM9 13l2 2 4-4"/>',
};
const icon = (k, on = false) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" fill="' +
  (on ? "currentColor" : "none") +
  '">' +
  svg[k] +
  "</svg>";
const esc = (t) =>
  String(t ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const titles = {
  featured: "全部壁纸",
  today: "今日精选",
  newest: "上架顺序",
  bundled: "本机内置",
  calm: "自然写生",
  east: "东方意境",
  space: "深夜宇宙",
  minimal: "极简抽象",
  balance: "光影风景",
  ukiyo: "浮世绘",
  shinHanga: "新版画",
  nouveau: "新艺术运动",
  inkWash: "水墨", impressionism: "印象派", deco: "装饰艺术", bauhaus: "包豪斯", paperCut: "剪纸",
};
const topics = {
  landscape: "风景",
  animals: "动物",
  nature: "自然",
  objects: "物件",
  space: "宇宙",
  abstract: "抽象",
};
const albums = ["calm", "east", "space", "minimal", "balance", "ukiyo", "shinHanga", "nouveau", "inkWash", "impressionism", "deco", "bauhaus", "paperCut"];
const languages = {
  "zh-Hans": "简体中文",
  en: "英文",
  "zh-Hant": "繁体中文",
  ja: "日文",
};
const localDay = () =>
  new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
let state,
  config,
  lookup,
  page = "featured",
  day = localDay(),
  selected,
  busy = false,
  drag,
  mode = "tiles",
  timer,
  watcher;
const historyStack = [];
const modal = $("#modal");
const dayKey = () => "today." + day;
const pinned = () => config.shelves[dayKey()] || [];
const name = (k) => lookup.get(k)?.names["zh-Hans"] || k;
const changed = () => JSON.stringify(state.base) !== JSON.stringify(config);
const opts = (obj, active) =>
  Object.entries(obj)
    .map(
      ([v, t]) =>
        '<option value="' +
        esc(v) +
        '" ' +
        (v === active ? "selected" : "") +
        ">" +
        esc(t) +
        "</option>",
    )
    .join("");
const media = (k, file) =>
  "https://rtquickidea.oss-cn-beijing.aliyuncs.com/besttheme/wallpapers/v1/" +
  encodeURIComponent(k) +
  "/" +
  lookup.get(k).version +
  "/" +
  file;
const img = (k) => media(k, "cover.jpg");
let token;
async function prepare(form) {
  const movie = form.get("MOV"),
    still = form.get("HEIC");
  if (movie.size + still.size > 24 * 1024 * 1024)
    throw Error("原片合计不能超过 24 MB");
  const worker = new Worker("./transcode.js", { type: "module" });
  try {
    const parts = await new Promise((resolve, reject) => {
      const failed = () =>
        reject(Error("预览生成失败，请检查 MOV 文件或刷新后重试"));
      worker.onerror = failed;
      worker.onmessage = (e) => (e.data ? resolve(e.data) : failed());
      worker.postMessage(movie);
    });
    for (const [key, data] of Object.entries(parts))
      form.set(key, new Blob([data]), key);
    for (const ext of ["MOV", "HEIC"]) {
      form.set("original." + ext, form.get(ext));
      form.delete(ext);
    }
    $("#submit").textContent = "正在上传并校验…";
  } finally {
    worker.terminate();
  }
}
function notice(text) {
  if (modal.open && $("#error")) {
    $("#error").textContent = text;
    return;
  }
  clearTimeout(timer);
  $("#toast").hidden = false;
  $("#toast").textContent = text;
  timer = setTimeout(() => ($("#toast").hidden = true), 3500);
}
async function request(path, data) {
  const opts = {};
  if (data) {
    const file = data instanceof FormData;
    opts.method = "POST";
    opts.body = file ? data : JSON.stringify(data);
    opts.headers = {
      "If-Match": state.revision,
      ...(file ? {} : { "Content-Type": "application/json" }),
    };
  }
  if (path === "upload") await prepare(data);
  opts.headers = { ...opts.headers, Authorization: "Bearer " + token };
  const r = await fetch("/admin/api/" + path, opts);
  const payload = await r.json();
  if (!r.ok) throw Error(payload.error || "请求失败");
  return payload;
}
function adopt(result) {
  state = result;
  config = state.draft;
  lookup = new Map(config.items.map((i) => [i.id, i]));
  if (state.job.running) {
    clearTimeout(watcher);
    watcher = setTimeout(poll, 850);
  }
}
async function poll() {
  try {
    const result = await request("state");
    adopt(result);
    if (!state.job.running) {
      historyStack.length = 0;
      render();
      notice(state.job.message);
    } else refreshStatus();
  } catch (e) {
    notice(e.message);
    watcher = setTimeout(poll, 3000);
  }
}
function refreshStatus() {
  $("#status").textContent = state.job.running
    ? state.job.message
    : busy
      ? "正在保存…"
      : changed()
        ? "云端草稿已保存"
        : "暂无未发布更改";
  $("#check").textContent = state.job.running ? "发布中…" : "发布更改";
  $("#check").disabled = busy || state.job.running;
  $("#undo").disabled = busy || state.job.running || !historyStack.length;
  $("#upload").disabled = busy || state.job.running;
}
async function save(action, data, after) {
  if (busy || state.job.running) {
    notice("正在处理，请稍候");
    return;
  }
  busy = true;
  refreshStatus();
  try {
    const result = await request(action, data);
    if (action === "save") historyStack.push(config);
    if (historyStack.length > 32) historyStack.shift();
    if (["discard", "publish", "upload"].includes(action))
      historyStack.length = 0;
    adopt(result);
    modal.close();
    if (action === "publish") notice("已发布，App 下次刷新时生效");
    after?.();
    render();
  } catch (error) {
    notice(error.message);
  } finally {
    busy = false;
    refreshStatus();
  }
}
function edit(fn, after) {
  const next = structuredClone(config);
  fn(next);
  return save("save", next, after);
}
function source(key = page, doc = config) {
  if (key === "featured" || key === "bundled") return doc[key];
  if (key === "newest") return doc.items.map((x) => x.id);
  if (key === "today") {
    if (doc.shelves[dayKey()]?.length) return doc.shelves[dayKey()];
    const seq = doc.featured,
      start =
        (Math.floor(Date.parse(day + "T00:00:00Z") / 86400000) + 719163) %
        seq.length;
    return Array.from(
      { length: Math.min(seq.length, seq.length <= 12 ? 3 : 9) },
      (_, i) => seq[(start + i) % seq.length],
    );
  }
  return doc.shelves[key] || [];
}
function filtered() {
  const term = $("#search").value.toLowerCase().trim(),
    topic = $("#topic").value,
    access = $("#access").value;
  return source().filter((k) => {
    const row = lookup.get(k);
    return (
      (!topic || row.topic === topic) &&
      (!access || row.premium === (access === "paid")) &&
      [k, ...Object.values(row.names)].some((s) =>
        s.toLowerCase().includes(term),
      )
    );
  });
}
function reset() {
  for (const id of ["search", "topic", "access"]) $("#" + id).value = "";
}
function go(key) {
  page = key;
  reset();
  selected = source()[0];
  $("#inspector").classList.remove("show");
  window.scrollTo(0, 0);
  render();
}
function nav() {
  const tab = (key, ico) =>
    '<button data-nav="' +
    key +
    '" title="' +
    titles[key] +
    '" class="' +
    (key === page ? "on" : "") +
    '">' +
    (ico
      ? icon(ico)
      : '<img src="' +
        img(source(key)[0] || config.featured[0]) +
        '" alt="">') +
    '<span class="label">' +
    titles[key] +
    "</span><em>" +
    (key === "today" && !pinned().length ? "自动" : source(key).length) +
    "</em></button>";
  $("#nav").innerHTML =
    "<p>内容管理</p>" +
    tab("featured", "grid") +
    tab("today", "star") +
    tab("newest", "clock") +
    tab("bundled", "phone") +
    "<p>艺术馆</p>" +
    albums.map((k) => tab(k)).join("");
  $("#crumb").textContent = titles[page];
  $("#heading").textContent = titles[page];
}
function schedule() {
  const el = $("#schedule");
  el.innerHTML = "";
  if (page !== "today") return;
  const custom = pinned().length > 0;
  el.innerHTML =
    '<div class="flex"><input type="date" id="date" value="' +
    day +
    '" aria-label="排期日期"><div class="grow"></div><button class="outline" id="choose">' +
    icon("plus") +
    "选择壁纸</button></div><p>" +
    (custom
      ? "手动精选 · " + pinned().length + " / 9 张，按下方顺序展示。"
      : "自动轮换 · 按用户当地日期每日更新。选择壁纸可覆盖当天的轮换。") +
    '</p><div class="flex" id="dates"></div>';
  $("#date").onchange = (e) => {
    if (e.target.value) {
      day = e.target.value;
      go("today");
    }
  };
  $("#choose").onclick = choose;
  const dates = Object.keys(config.shelves)
    .filter((k) => k.startsWith("today."))
    .sort();
  $("#dates").innerHTML =
    (custom ? '<button class="danger" id="auto">恢复自动轮换</button>' : "") +
    dates
      .filter((k) => k !== dayKey())
      .map(
        (k) =>
          '<button class="outline" data-date="' +
          esc(k.slice(6)) +
          '">' +
          esc(k.slice(6)) +
          "</button>",
      )
      .join("");
  if (custom)
    $("#auto").onclick = () => edit((doc) => delete doc.shelves[dayKey()]);
  $("#dates").onclick = (e) => {
    if (e.target.dataset.date) {
      day = e.target.dataset.date;
      go("today");
    }
  };
}
function toggle(key) {
  const current = pinned();
  if (!current.includes(key) && current.length >= 9)
    return notice("每日最多 9 张，请先移除一张");
  const updated = current.includes(key)
    ? current.filter((k) => k !== key)
    : [...current, key];
  edit(
    (next) => {
      if (updated.length) next.shelves[dayKey()] = updated;
      else delete next.shelves[dayKey()];
    },
    () =>
      notice(
        updated.includes(key)
          ? "已加入 " + day + " 精选"
          : updated.length
            ? "已移出精选"
            : "已恢复自动轮换",
      ),
  );
}
function move(key, to) {
  const seq = source().slice(),
    index = seq.indexOf(key);
  if (
    page === "bundled" ||
    index < 0 ||
    to === index ||
    to < 0 ||
    to >= seq.length ||
    !Number.isInteger(to)
  )
    return;
  seq.splice(index, 1);
  seq.splice(to, 0, key);
  edit(
    (doc) => {
      if (page === "newest") doc.items = seq.map((k) => lookup.get(k));
      else if (page === "featured") doc.featured = seq;
      else doc.shelves[page === "today" ? dayKey() : page] = seq;
    },
    () => {
      selected = key;
      requestAnimationFrame(() =>
        document
          .querySelector(".card.selected")
          ?.scrollIntoView({ block: "nearest" }),
      );
    },
  );
}
function grid() {
  const items = filtered(),
    order = source(),
    pos = new Map(order.map((k, i) => [k, i + 1]));
  if (!items.includes(selected)) selected = items[0];
  $("#count").textContent = items.length;
  $("#tiles").className = mode === "tiles" ? "on" : "";
  $("#rows").className = mode === "rows" ? "on" : "";
  $("#hint").innerHTML =
    "<span>" +
    icon("drag") +
    "</span>" +
    (page === "bundled"
      ? "随 App 安装，更新内置文件需要重新发版"
      : page === "featured"
        ? "拖动调整默认排序，星标加入精选"
        : page === "newest"
          ? "拖动调整上架顺序，前 10 张展示在「最新上架」"
          : page === "today"
            ? "拖动后按当前顺序手动排期"
            : "拖动调整专辑顺序") +
    '<button id="dateLink">' +
    icon("star") +
    " " +
    (day === localDay() ? "今日" : day.slice(5)) +
    " · " +
    pinned().length +
    "/9</button>";
  $("#dateLink").onclick = () => go("today");
  const cards = $("#cards");
  cards.className = mode === "rows" ? "list" : "";
  cards.innerHTML =
    items
      .map((k) => {
        const row = lookup.get(k),
          mark = pinned().includes(k);
        return (
          '<article tabindex="0" aria-label="' +
          esc(name(k)) +
          '" class="card ' +
          (selected === k ? "selected" : "") +
          '" draggable="' +
          (page !== "bundled") +
          '" data-id="' +
          k +
          '"><div class="art"><img loading="lazy" draggable="false" src="' +
          img(k) +
          '" alt=""><span class="rank">' +
          String(pos.get(k)).padStart(2, "0") +
          '</span><span class="premium ' +
          (row.premium ? "" : "free") +
          '" title="' +
          (row.premium ? "会员专享" : "免费") +
          '">' +
          (row.premium ? icon("crown") : "免费") +
          '</span></div><div class="caption"><strong>' +
          esc(name(k)) +
          "</strong><small>" +
          topics[row.topic] +
          "</small><small>" +
          (row.premium ? "会员专享" : "免费") +
          '</small><button class="' +
          (mark ? "marked" : "") +
          '" title="' +
          (mark ? "移出" : "加入") +
          day +
          ' 精选" aria-pressed="' +
          mark +
          '">' +
          icon("star", mark) +
          "</button></div></article>"
        );
      })
      .join("") || '<div class="empty">没有匹配的壁纸</div>';
  inspect();
}
function inspect() {
  const target = $("#inspector"),
    item = lookup.get(selected);
  if (!item) {
    target.innerHTML = "";
    target.classList.remove("show");
    return;
  }
  const pos = source().indexOf(selected),
    mark = pinned().includes(selected);
  target.innerHTML =
    '<div class="between"><h2>壁纸详情</h2><span class="subtle">' +
    (config.bundled.includes(selected)
      ? "本机内置"
      : state.base.featured.includes(selected)
        ? "OSS 云端"
        : "待发布") +
    '</span><button id="mobileClose" class="close">' +
    icon("close") +
    "</button></div>" +
    '<div class="preview"><img src="' +
    img(selected) +
    '" alt=""><video muted playsinline preload="none"></video><div class="clock" style="color:' +
    (item.dark ? "white" : "#131514") +
    '">9:41</div><button id="play">' +
    icon("play") +
    '动态预览</button></div><div class="name">' +
    esc(name(selected)) +
    "<small>" +
    esc(selected) +
    "</small></div>" +
    '<div class="line divide"><span>分类</span>' +
    topics[item.topic] +
    '</div><div class="line"><span>会员专享</span><button class="switch" role="switch" aria-label="会员专享" id="premium" aria-checked="' +
    item.premium +
    '"></button></div>' +
    '<div class="line"><span>' +
    (day === localDay() ? "今日精选" : day.slice(5) + " 精选") +
    '</span><button class="switch" role="switch" aria-label="加入精选" id="pin" aria-checked="' +
    mark +
    '"></button></div>' +
    (page === "bundled"
      ? ""
      : '<div class="line"><span>排序位置</span><div class="flex"><button id="up" title="上移" ' +
        (!pos ? "disabled" : "") +
        ">" +
        icon("up") +
        '</button><input type="number" min="1" max="' +
        source().length +
        '" value="' +
        (pos + 1) +
        '" aria-label="排序位置" id="position"><button id="down" title="下移" ' +
        (pos === source().length - 1 ? "disabled" : "") +
        ">" +
        icon("down") +
        "</button></div></div>") +
    '<button class="wide outline" id="edit">' +
    icon("edit") +
    "编辑信息</button>";
  const v = target.querySelector("video"),
    play = $("#play");
  v.onended = v.onpause = () => {
    play.innerHTML = icon("play") + "动态预览";
  };
  play.onclick = async () => {
    if (!v.paused) return v.pause();
    if (!v.src) v.src = media(selected, "preview.mp4");
    try {
      await v.play();
      play.innerHTML = icon("pause") + "暂停";
    } catch {
      notice("预览加载失败");
    }
  };
  $("#premium").onclick = () =>
    edit(
      (doc) =>
        (doc.items.find((i) => i.id === selected).premium = !item.premium),
    );
  $("#pin").onclick = () => toggle(selected);
  $("#mobileClose").onclick = () => target.classList.remove("show");
  $("#edit").onclick = () => editor(item);
  if ($("#position")) {
    $("#up").onclick = () => move(selected, pos - 1);
    $("#down").onclick = () => move(selected, pos + 1);
    $("#position").onchange = (e) => {
      if (e.target.checkValidity() && e.target.value)
        move(selected, +e.target.value - 1);
      else e.target.value = pos + 1;
    };
    $("#position").onkeydown = (e) => {
      if (e.key === "Enter") e.target.blur();
    };
  }
}
function render() {
  nav();
  schedule();
  grid();
  refreshStatus();
}
function show(title, body, buttons) {
  modal.innerHTML =
    '<div class="between"><h2>' +
    title +
    '</h2><button class="close" aria-label="关闭">' +
    icon("close") +
    "</button></div>" +
    body +
    '<div id="error" class="error"></div><div class="actions">' +
    buttons +
    "</div>";
  modal.querySelector(".close").onclick = () => modal.close();
  if (!modal.open) modal.showModal();
}
function choose() {
  let list = pinned().slice();
  show(
    "选择精选 · " + day,
    '<p>按选择顺序排列，最多 9 张。保存后可拖动调整顺序。</p><input class="outline wide" id="find" placeholder="搜索名称或 ID"><div id="choices"></div>',
    '<span class="grow" id="chosen"></span><button id="apply" class="solid">保存精选</button>',
  );
  function refresh() {
    $("#chosen").textContent = "已选 " + list.length + "/9";
    $("#choices").innerHTML = config.featured
      .filter((k) =>
        (name(k) + k).toLowerCase().includes($("#find").value.toLowerCase()),
      )
      .map(
        (k) =>
          '<button data-key="' +
          k +
          '" class="' +
          (list.includes(k) ? "included" : "") +
          '"><img loading="lazy" src="' +
          img(k) +
          '" alt=""><span>' +
          esc(name(k)) +
          "</span><b>" +
          (list.includes(k) ? list.indexOf(k) + 1 : "＋") +
          "</b></button>",
      )
      .join("");
  }
  $("#find").oninput = refresh;
  $("#choices").onclick = (e) => {
    const k = e.target.closest("button")?.dataset.key;
    if (!k) return;
    if (list.includes(k)) list = list.filter((i) => i !== k);
    else if (list.length < 9) list.push(k);
    else return notice("最多选 9 张");
    $("#error").textContent = "";
    refresh();
  };
  $("#apply").onclick = () =>
    edit(
      (doc) => {
        if (list.length) doc.shelves[dayKey()] = list;
        else delete doc.shelves[dayKey()];
      },
      () => {
        selected = list[0];
      },
    );
  refresh();
}
function editor(item) {
  const add = !item;
  show(
    add ? "上传动态壁纸" : "编辑壁纸信息",
    '<form id="form" class="formgrid">' +
      (add
        ? '<label class="drop full" id="drop">' +
          icon("upload") +
          '拖入或选择配对的 HEIC 和 MOV<small id="files">原始 Live Photo · 合计不超过 24 MB</small><input hidden type="file" multiple accept=".heic,.mov" id="pair"></label><small class="full">导入即上传至公开 OSS，放弃草稿不会删除文件。封面取自动画首帧，预览最长 12 秒。原片保持不变。</small><label class="field full">壁纸 ID<input name="id" placeholder="留空自动生成"></label>'
        : "") +
      Object.entries(languages)
        .map(
          ([l, t]) =>
            '<label class="field">' +
            t +
            '名称<input name="' +
            l +
            '" maxlength="100" value="' +
            esc(item?.names[l]) +
            '" ' +
            (l === "zh-Hans"
              ? "required"
              : 'placeholder="默认使用简体中文名"') +
            "></label>",
        )
        .join("") +
      '<label class="field">分类<select name="topic">' +
      opts(topics, item?.topic) +
      '</select></label><label class="field">锁屏文字<select name="dark">' +
      opts(
        { light: "深色文字", dark: "浅色文字" },
        item?.dark ? "dark" : "light",
      ) +
      '</select></label><div class="checks full"><label><input name="premium" type="checkbox" ' +
      (item?.premium !== false ? "checked" : "") +
      '>会员专享</label></div><div class="field full">加入专辑</div><div class="checks full">' +
      albums
        .map(
          (k) =>
            '<label><input type="checkbox" name="shelf" value="' +
            k +
            '" ' +
            (item && source(k).includes(item.id) ? "checked" : "") +
            ">" +
            titles[k] +
            "</label>",
        )
        .join("") +
      "</div></form>",
    '<button class="outline" id="cancel">取消</button><button type="submit" form="form" id="submit" class="accent">' +
      (add ? "导入草稿" : "保存信息") +
      "</button>",
  );
  $("#cancel").onclick = () => modal.close();
  const files = {};
  if (add) {
    function receive(set) {
      for (const f of set) {
        const ext = f.name.split(".").pop().toUpperCase();
        if (["HEIC", "MOV"].includes(ext)) files[ext] = f;
      }
      $("#files").textContent = ["HEIC", "MOV"]
        .map((ext) => files[ext]?.name || "缺少 " + ext)
        .join(" · ");
    }
    $("#pair").onchange = (e) => receive(e.target.files);
    $("#drop").ondragover = (e) => {
      e.preventDefault();
      $("#drop").classList.add("over");
    };
    $("#drop").ondragleave = () => $("#drop").classList.remove("over");
    $("#drop").ondrop = (e) => {
      e.preventDefault();
      $("#drop").classList.remove("over");
      receive(e.dataTransfer.files);
    };
  }
  $("#form").onsubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target),
      cn = form.get("zh-Hans").trim();
    if (!cn) return notice("请填写简体中文名");
    const data = {
      ...item,
      names: Object.fromEntries(
        Object.keys(languages).map((l) => [l, form.get(l).trim() || cn]),
      ),
      topic: form.get("topic"),
      dark: form.get("dark") === "dark",
      premium: form.has("premium"),
      focalY: item?.focalY ?? 0.5,
    };
    const memberships = form.getAll("shelf");
    if (!add)
      return edit((doc) => {
        Object.assign(
          doc.items.find((i) => i.id === item.id),
          data,
        );
        for (const k of albums) {
          const group = doc.shelves[k] || [];
          if (memberships.includes(k)) {
            if (!group.includes(item.id)) doc.shelves[k] = [...group, item.id];
          } else doc.shelves[k] = group.filter((id) => id !== item.id);
        }
      });
    if (!files.HEIC || !files.MOV) return notice("请同时选择 HEIC 和 MOV");
    const payload = new FormData();
    payload.set("id", form.get("id").trim());
    payload.set("item", JSON.stringify(data));
    payload.set("shelves", JSON.stringify(memberships));
    for (const k of ["HEIC", "MOV"]) payload.set(k, files[k]);
    const b = $("#submit");
    b.disabled = true;
    b.textContent = "校验并生成预览…";
    await save("upload", payload, () => {
      page = "featured";
      reset();
      selected = config.featured[0];
      window.scrollTo(0, 0);
      notice("已导入草稿，发布后在 App 生效");
    });
    b.disabled = false;
    b.textContent = "导入草稿";
  };
}
function review() {
  const base = state.base,
    old = new Map(base.items.map((i) => [i.id, i])),
    diff = [];
  for (const row of config.items) {
    const before = old.get(row.id);
    if (!before) diff.push("新增 · " + name(row.id));
    else {
      if (before.premium !== row.premium)
        diff.push(name(row.id) + " → " + (row.premium ? "会员专享" : "免费"));
      if (
        JSON.stringify({ ...before, premium: row.premium }) !==
        JSON.stringify(row)
      )
        diff.push("信息更新 · " + name(row.id));
    }
  }
  for (const k of ["featured", "newest"])
    if (source(k).join() !== source(k, base).join())
      diff.push(titles[k] + "已调整");
  for (const k of new Set([
    ...Object.keys(base.shelves),
    ...Object.keys(config.shelves),
  ])) {
    const seq = config.shelves[k] || [];
    if (seq.join() !== (base.shelves[k] || []).join())
      diff.push(
        k.startsWith("today.")
          ? k.slice(6) + " 精选 · " + (seq.map(name).join("、") || "自动轮换")
          : titles[k] + " · " + seq.length + " 张",
      );
  }
  const dirty = changed();
  show(
    "发布更改",
    '<p>目标为阿里云 OSS 正式目录。发布后，App 下次刷新时生效。</p><div class="details">' +
      (diff.map((t) => "<div>" + esc(t) + "</div>").join("") ||
        "暂无待发布更改") +
      "</div><p>作品原件为公开读取，会员限制由 App 执行。</p>",
    (dirty ? '<button id="discard" class="danger">放弃草稿</button>' : "") +
      '<div class="grow"></div><button class="outline" id="cancel">返回</button><button class="accent" id="publish" ' +
      (!dirty ? "disabled" : "") +
      ">确认发布</button>",
  );
  $("#cancel").onclick = () => modal.close();
  if (dirty)
    $("#discard").onclick = () => {
      if (confirm("放弃所有未发布的更改？线上内容不受影响。"))
        save("discard", {});
    };
  $("#publish").onclick = () => save("publish", { confirm: true });
}
$("#undo").innerHTML = icon("undo");
$("#glass").innerHTML = icon("search");
$("#upload").innerHTML = icon("plus") + "上传壁纸";
$("#topic").innerHTML = opts({ "": "全部分类", ...topics });
for (const [key, ico] of [
  ["tiles", "grid"],
  ["rows", "list"],
]) {
  $("#" + key).innerHTML = icon(ico);
  $("#" + key).onclick = () => {
    mode = key;
    grid();
  };
}
$("#nav").onclick = (e) => {
  const k = e.target.closest("button")?.dataset.nav;
  if (k) go(k);
};
$("#undo").onclick = async () => {
  if (historyStack.length) {
    const last = historyStack.at(-1);
    await save("save", last, () => historyStack.splice(-2));
  }
};
$("#upload").onclick = () => editor();
$("#check").onclick = review;
for (const id of ["search", "topic", "access"]) $("#" + id).oninput = grid;
const cards = $("#cards");
cards.onclick = (e) => {
  const card = e.target.closest("article");
  if (!card) return;
  if (e.target.closest("button")) return toggle(card.dataset.id);
  selected = card.dataset.id;
  cards.querySelector(".selected")?.classList.remove("selected");
  card.classList.add("selected");
  inspect();
  $("#inspector").classList.add("show");
};
cards.onkeydown = (e) => {
  if (e.key === "Enter" && e.target.matches("article")) e.target.click();
};
cards.ondragstart = (e) => {
  drag = e.target.closest("article");
  if (!drag || page === "bundled") return e.preventDefault();
  e.dataTransfer.setData("text/plain", drag.dataset.id);
  drag.classList.add("drag");
};
cards.ondragover = (e) => {
  if (!drag) return;
  e.preventDefault();
  cards.querySelector(".target")?.classList.remove("target");
  e.target.closest("article")?.classList.add("target");
};
cards.ondragend = () => {
  drag?.classList.remove("drag");
  cards.querySelector(".target")?.classList.remove("target");
  drag = null;
};
cards.ondrop = (e) => {
  e.preventDefault();
  const target = e.target.closest("article");
  if (drag && target)
    move(drag.dataset.id, source().indexOf(target.dataset.id));
  cards.ondragend();
};
if (parent === window) location.replace("/admin/#wallpapers");
else {
  window.addEventListener("message", async (e) => {
    if (e.source !== parent || e.origin !== location.origin) return;
    if (e.data === "pause") return document.querySelector("video")?.pause();
    if (token || !e.data?.token) return;
    token = e.data.token;
    try {
      adopt(await request("state"));
      render();
    } catch (err) {
      $("#cards").textContent = err.message + "。请刷新页面重新登录。";
    }
  });
  parent.postMessage("studio-ready", location.origin);
}

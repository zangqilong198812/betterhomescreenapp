const bucket = "rtquickidea";
const prefix = "besttheme/wallpapers/v1/";
const root = "https://" + bucket + ".oss-cn-beijing.aliyuncs.com/";
const encode = (s) => new TextEncoder().encode(s);
export async function hash(data) {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    typeof data === "string" ? encode(data) : data,
  );
  return Array.from(new Uint8Array(bytes), (x) =>
    x.toString(16).padStart(2, "0"),
  ).join("");
}

// Only called with server-generated paths. Never return signed headers to the client.
export async function object(env, path, body, type = "") {
  const method = body ? "PUT" : "GET";
  const date = new Date().toUTCString();
  const key = await crypto.subtle.importKey(
    "raw",
    encode(env.OSS_ACCESS_KEY_SECRET),
    { name: "HMAC", hash: "SHA-1" },
    false,
    ["sign"],
  );
  const message = [
    method,
    "",
    type,
    date,
    "/" + bucket + "/" + prefix + path,
  ].join("\n");
  const signature = await crypto.subtle.sign("HMAC", key, encode(message));
  const headers = new Headers({
    "Accept-Encoding": "identity",
    Date: date,
    Authorization:
      "OSS " +
      env.OSS_ACCESS_KEY_ID +
      ":" +
      btoa(String.fromCharCode(...new Uint8Array(signature))),
  });
  if (body) {
    headers.set("Content-Type", type);
    headers.set(
      "Cache-Control",
      path === "catalog.json" ? "no-cache, max-age=0" : "public, max-age=31536000, immutable",
    );

  }
  if (!body && path !== "catalog.json") {
    headers.delete("Authorization");
    headers.delete("Date");
  }
  const response = await fetch(root + prefix + path, {
    method,
    headers,
    body,
    redirect: "manual",
    cache: "no-store",
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw Error("OSS " + response.status);
  if (body) await response.arrayBuffer();
  return response;
}

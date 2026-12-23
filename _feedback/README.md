# Minimalist on Cloudflare

The Worker serves the site at https://minimalist.rethinking.art and stores feedback in D1. The previous GitHub Pages site and its CNAME remain available to older app builds. Keep published tutorial URLs, including their .html extensions.

From this directory run `sh build.sh && wrangler deploy` after changing any site files. Only public/ is uploaded as static assets. For a fresh database run `wrangler d1 execute minimalist-feedback --remote --file schema.sql`. Set or rotate the admin key with `wrangler secret put ADMIN_TOKEN`. Keep the key out of the repository.

For development, set ADMIN_TOKEN in a local .dev.vars file. Run `sh build.sh`, `wrangler d1 execute minimalist-feedback --local --file schema.sql`, then `wrangler dev --local`. Visit /admin/ to read messages. The admin key is held in page memory and cleared on reload.

POST /feedback accepts a UUID v4 id, message (1–2000 characters) and optional email. Reuse the same ID for identical retries. GET /admin/feedback supports status (open, done, all) and before (exclusive sequence cursor). PATCH /admin/feedback accepts seq and done. Both admin operations require bearer authentication.

## 壁纸工作室

访问 /admin/#wallpapers，用反馈后台的管理员密钥登录。页面刷新后需要重新登录。线上与本机旧工具不共享草稿，请避免同时发布。若线上发生外部更改，先备份 D1 中的 draft，再核对差异。

部署前在此目录运行 npm ci 和 wrangler d1 execute minimalist-feedback --remote --file wallpapers.sql。使用 wrangler secret put 分别配置 OSS_ACCESS_KEY_ID 和 OSS_ACCESS_KEY_SECRET，保留 ADMIN_TOKEN。运行 sh build.sh && wrangler deploy。构建脚本拆分 @ffmpeg/core 0.12.10 的原始 WASM 文件，浏览器仅在导入时加载。该组件使用 GPL-2.0-or-later，源码与构建配置见 https://github.com/ffmpegwasm/ffmpeg.wasm 。

管理员导入 HEIC 和 MOV 时会立即将原片、首帧封面和最长 12 秒的预览上传至 rtquickidea 的公开 besttheme/wallpapers/v1/ 目录。相同原片请勿含有私密信息。放弃草稿不会删除这些对象。只有确认发布才会更新 catalog.json。会员开关由 App 执行。

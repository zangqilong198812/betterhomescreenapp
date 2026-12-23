import {studio} from './wallpapers.mjs';
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
const headers = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff'
};
const reply = (status, body = {}) => Response.json(body, { status, headers });

async function authorized(request, env) {
  const value = request.headers.get('Authorization');
  if (!env.ADMIN_TOKEN || !value) return false;
  const digest = text => crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return crypto.subtle.timingSafeEqual(await digest(value), await digest('Bearer ' + env.ADMIN_TOKEN));
}

async function handle(request, env) {
  const {pathname, searchParams} = new URL(request.url);
  const method = request.method;
  if (pathname.startsWith('/admin/api/')) {
    if (!(await authorized(request, env))) {
      const key = 'auth:' + (request.headers.get('CF-Connecting-IP') || 'local');
      return reply((await env.LIMIT.limit({key})).success ? 401 : 429);
    }
    return studio(request, env, reply);
  }
  if ((method === 'GET' || method === 'HEAD') && pathname !== '/admin/feedback') {
    const url = new URL(request.url);
    if (pathname === '/admin') return Response.redirect(url.origin + '/admin/',302);
    if (pathname === '/' || pathname === '/admin/') url.pathname += 'index.html';
    const asset = await env.ASSETS.fetch(new Request(url,request));
    const result = new Response(asset.body,asset);
    result.headers.set('X-Content-Type-Options','nosniff');
    result.headers.set('X-Frame-Options',pathname === '/admin/wallpapers/index.html' ? 'SAMEORIGIN' : 'DENY');
    if (pathname.startsWith('/admin/') && !pathname.includes('/core-')) result.headers.set('Cache-Control','no-store');
    return result;
  }
  const submit = pathname === '/feedback' && method === 'POST';
  if (!submit && pathname !== '/admin/feedback') return reply(404);
  if (submit || !(await authorized(request, env))) {
    const ip = request.headers.get('CF-Connecting-IP') || 'local';
    if (!(await env.LIMIT.limit({key: (submit ? 'send:' : 'auth:') + ip})).success) return reply(429);
    if (!submit) return reply(401);
  }
  if (method === 'GET') {
    const before = Number(searchParams.get('before') ?? Number.MAX_SAFE_INTEGER);
    const status = searchParams.get('status') ?? 'all';
    if (!Number.isSafeInteger(before) || !['all','open','done'].includes(status)) return reply(400);
    const query = 'SELECT seq, message, email, created_at, done FROM feedback WHERE seq < ? ' +
      (status === 'all' ? '' : 'AND done = ? ') + 'ORDER BY seq DESC LIMIT 31';
    const args = status === 'all' ? [before] : [before, Number(status === 'done')];
    const {results} = await env.DB.prepare(query).bind(...args).all();
    return reply(200, {items:results.slice(0,30), more:results.length > 30});
  }
  if (!submit && method !== 'PATCH') return reply(405);
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return reply(415);
  if (!request.headers.has('content-length')) return reply(411);
  if (Number(request.headers.get('content-length')) > 65536) return reply(413);
  const data = await request.json().catch(() => null);
  if (!data) return reply(400);
  if (!submit) {
    if (!Number.isSafeInteger(data.seq) || typeof data.done !== 'boolean') return reply(400);
    const result = await env.DB.prepare('UPDATE feedback SET done=? WHERE seq=?')
      .bind(Number(data.done),data.seq).run();
    return reply(result.meta.changes ? 200 : 404);
  }
  if (typeof data.id !== 'string' || !uuid.test(data.id) || typeof data.message !== 'string') return reply(400);
  const message = data.message.trim();
  const email = data.email ?? '';
  if (!message || message.includes('\0') || Array.from(new Intl.Segmenter().segment(message)).length > 2000) return reply(400);
  if (typeof email !== 'string' || email.length > 254 || (email && !/^[^@\s\p{C}]+@[^@\s\p{C}]+\.[^@\s\p{C}]+$/u.test(email))) return reply(422);
  const id = data.id.toLowerCase();
  const result = await env.DB.prepare('INSERT INTO feedback(id,message,email) VALUES (?,?,?) ON CONFLICT(id) DO NOTHING')
    .bind(id,message,email).run();
  if (!result.meta.changes) {
    const same = await env.DB.prepare('SELECT seq FROM feedback WHERE id=? AND message=? AND email=?')
      .bind(id,message,email).first();
    if (!same) return reply(409);
  }
  return reply(201,{id});
}

export default {
  async fetch(request, env) {
    try { return await handle(request, env); }
    catch { return reply(500); }
  }
};

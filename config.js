import {isAdmin} from '../_auth.js';
export async function onRequestGet({env}) {
  const v = await env.NOVA.get('config');
  return new Response(v || '{}', {headers: {'content-type': 'application/json', 'cache-control': 'public, max-age=15'}});
}
export async function onRequestPut({request, env}) {
  if (!await isAdmin(request, env)) return new Response('no', {status: 401});
  const t = await request.text();
  if (t.length > 1500000) return new Response('too big', {status: 413});
  try { JSON.parse(t); } catch { return new Response('bad json', {status: 400}); }
  await env.NOVA.put('config', t);
  return new Response('ok');
}

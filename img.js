import {isAdmin} from '../_auth.js';
export async function onRequestPost({request, env}) {
  if (!await isAdmin(request, env)) return new Response('no', {status: 401});
  const type = request.headers.get('content-type') || '';
  if (!/^image\/(jpeg|png|webp)$/.test(type)) return new Response('bad type', {status: 415});
  const buf = await request.arrayBuffer();
  if (buf.byteLength > 3e6) return new Response('too big', {status: 413});
  const id = crypto.randomUUID();
  await env.NOVA.put('img:' + id, buf, {metadata: {type}});
  return Response.json({url: '/api/img?id=' + id});
}
export async function onRequestGet({request, env}) {
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!/^[a-f0-9-]{36}$/.test(id)) return new Response('', {status: 404});
  const {value, metadata} = await env.NOVA.getWithMetadata('img:' + id, 'arrayBuffer');
  if (!value) return new Response('', {status: 404});
  return new Response(value, {headers: {'content-type': (metadata && metadata.type) || 'image/jpeg',
    'cache-control': 'public, max-age=31536000, immutable', 'x-content-type-options': 'nosniff'}});
}

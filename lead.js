import {isAdmin} from '../_auth.js';
export async function onRequestPost(ctx) {
  const {request, env} = ctx;
  const d = await request.json().catch(() => null);
  if (!d || !String(d.name || '').trim() || String(d.phone || '').replace(/\D/g, '').length < 7)
    return new Response('bad request', {status: 400});
  const c = k => String(d[k] || '').slice(0, 500);
  const lead = {type: c('type'), l: c('l'), h: c('h'), dp: c('dp'), mat: c('mat'), wish: c('wish'),
    name: c('name'), phone: c('phone'), how: c('how'), at: new Date().toISOString()};
  await env.NOVA.put('lead:' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), JSON.stringify(lead), {expirationTtl: 31536000});
  if (env.BOT_TOKEN && env.CHAT_ID) {
    const text = `Новая заявка NOVA MEBEL\nМебель: ${lead.type || '-'}\nРазмеры (см): ${lead.l || '-'} x ${lead.h || '-'} x ${lead.dp || '-'}\nМатериал: ${lead.mat || '-'}\nПожелания: ${lead.wish || '-'}\nИмя: ${lead.name}\nТелефон: ${lead.phone}\nСвязь: ${lead.how || '-'}`;
    ctx.waitUntil(fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({chat_id: env.CHAT_ID, text})
    }).catch(() => {}));
  }
  return new Response('ok');
}
export async function onRequestGet({request, env}) {
  if (!await isAdmin(request, env)) return new Response('no', {status: 401});
  const {keys} = await env.NOVA.list({prefix: 'lead:', limit: 200});
  const out = await Promise.all(keys.map(async k => ({...JSON.parse(await env.NOVA.get(k.name) || '{}'), _id: k.name})));
  return Response.json(out);
}
export async function onRequestDelete({request, env}) {
  if (!await isAdmin(request, env)) return new Response('no', {status: 401});
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!id.startsWith('lead:')) return new Response('bad', {status: 400});
  await env.NOVA.delete(id);
  return new Response('ok');
}

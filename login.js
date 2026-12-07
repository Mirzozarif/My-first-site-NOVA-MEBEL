import {makeToken, safeEq} from '../_auth.js';
export async function onRequestPost({request, env}) {
  const d = await request.json().catch(() => ({}));
  if (!env.ADMIN_PASSWORD || !safeEq(d.password || '', env.ADMIN_PASSWORD)) {
    await new Promise(r => setTimeout(r, 700));
    return new Response('no', {status: 401});
  }
  return Response.json({token: await makeToken(env)});
}

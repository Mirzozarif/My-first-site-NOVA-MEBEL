const enc = new TextEncoder();
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const hmac = async (secret, data) => b64(await crypto.subtle.sign('HMAC',
  await crypto.subtle.importKey('raw', enc.encode(secret), {name: 'HMAC', hash: 'SHA-256'}, false, ['sign']), enc.encode(data)));
export function safeEq(a, b) {
  a = String(a); b = String(b); let r = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) r |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return r === 0;
}
export async function makeToken(env) {
  const p = String(Date.now() + 7 * 864e5);
  return p + '.' + await hmac(env.ADMIN_PASSWORD + '|nova-mebel', p);
}
export async function isAdmin(req, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const [p, sig] = (req.headers.get('authorization') || '').slice(7).split('.');
  if (!p || !sig || +p < Date.now()) return false;
  return safeEq(await hmac(env.ADMIN_PASSWORD + '|nova-mebel', p), sig);
}

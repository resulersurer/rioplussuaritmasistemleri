import { createHash, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SignJWT, jwtVerify } from 'jose';

const cookieName = 'rio_admin';
const options = {
  httpOnly: true, secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const, path: '/panel', maxAge: 60 * 60 * 8,
};

export function secretsMatch(actual: string, expected: string) {
  const digest = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(actual), digest(expected));
}

function sessionKey() {
  const secret = process.env.SESSION_SECRET;
  return secret && secret.length >= 32 ? new TextEncoder().encode(secret) : null;
}

export async function logIn(password: string) {
  const adminPassword = process.env.ADMIN_PASSWORD;
  const key = sessionKey();
  if (!key || !adminPassword || adminPassword.length < 16 || !secretsMatch(password, adminPassword)) return false;
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject('admin').setAudience('rio-plus-panel').setExpirationTime('8h').sign(key);
  (await cookies()).set(cookieName, token, options);
  return true;
}

export async function logOut() {
  (await cookies()).set(cookieName, '', { ...options, maxAge: 0 });
}

export async function isAdmin() {
  const key = sessionKey();
  const token = (await cookies()).get(cookieName)?.value;
  if (!token || !key) return false;
  try {
    await jwtVerify(token, key, { algorithms: ['HS256'], audience: 'rio-plus-panel', subject: 'admin' });
    return true;
  } catch {
    return false;
  }
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect('/panel');
}

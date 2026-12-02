export const ADMIN_COOKIE_NAME = 'nf_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface AdminSessionPayload {
  email: string;
  role: 'admin';
  exp: number;
}

function getAuthSecret(): string {
  const configured = process.env.AUTH_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return configured;
  }
  if (process.env.NODE_ENV === 'production') {
    // Ephemeral fallback if AUTH_SECRET was omitted; set AUTH_SECRET in .env for persistent sessions
    return process.env.ADMIN_PASSWORD || 'newsfront-ephemeral-secret-change-in-env';
  }
  return 'newsfront-local-dev-secret-change-in-production';
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function timingSafeEqual(a: string, b: string): boolean {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

async function signValue(data: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, enc.encode(data));
  return toBase64Url(new Uint8Array(signature));
}

export async function createAdminSessionToken(email: string): Promise<string> {
  const payload: AdminSessionPayload = {
    email,
    role: 'admin',
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encodedPayload = toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const signature = await signValue(encodedPayload, getAuthSecret());
  return `${encodedPayload}.${signature}`;
}

export async function verifyAdminSessionToken(token?: string | null): Promise<AdminSessionPayload | null> {
  if (!token || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return null;

  try {
    const expectedSig = await signValue(encodedPayload, getAuthSecret());
    if (!timingSafeEqual(providedSig, expectedSig)) return null;

    const decodedJson = new TextDecoder().decode(fromBase64Url(encodedPayload));
    const payload = JSON.parse(decodedJson) as AdminSessionPayload;
    if (!payload || payload.role !== 'admin' || !payload.email || !payload.exp) {
      return null;
    }
    if (payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function getConfiguredAdminCredentials(): {
  email: string;
  password: string;
  isConfigured: boolean;
} {
  const email = (process.env.ADMIN_EMAIL || 'admin@newsfront.local').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';
  if (process.env.NODE_ENV !== 'production' && !password) {
    return { email, password: 'newsfront-dev-admin', isConfigured: true };
  }
  return { email, password, isConfigured: Boolean(password) };
}

export function validateAdminCredentials(emailInput: string, passwordInput: string): {
  ok: boolean;
  error?: string;
} {
  const { email, password, isConfigured } = getConfiguredAdminCredentials();
  if (!isConfigured) {
    return {
      ok: false,
      error: 'Admin credentials are not configured on the server. Set ADMIN_EMAIL and ADMIN_PASSWORD in .env.',
    };
  }
  const normalizedInputEmail = emailInput.trim().toLowerCase();
  const emailMatch = timingSafeEqual(normalizedInputEmail, email);
  const passMatch = timingSafeEqual(passwordInput, password);
  if (!emailMatch || !passMatch) {
    return { ok: false, error: 'Invalid administrator email or password.' };
  }
  return { ok: true };
}

export function verifyCronBearerToken(authHeader?: string | null): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret || !authHeader) return false;
  const prefix = 'Bearer ';
  if (!authHeader.startsWith(prefix)) return false;
  const token = authHeader.slice(prefix.length).trim();
  return timingSafeEqual(token, secret);
}

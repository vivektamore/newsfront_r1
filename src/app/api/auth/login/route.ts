import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  validateAdminCredentials,
} from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { email = '', password = '' } = await req.json();
    const check = validateAdminCredentials(String(email), String(password));

    if (!check.ok) {
      return NextResponse.json(
        { success: false, error: check.error || 'Authentication failed.' },
        { status: 401 }
      );
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const token = await createAdminSessionToken(normalizedEmail);

    const forwardedProto = req.headers.get('x-forwarded-proto');
    const isHttps = forwardedProto === 'https' || req.nextUrl.protocol === 'https:';

    const res = NextResponse.json({
      success: true,
      user: { email: normalizedEmail, role: 'admin' },
    });

    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.COOKIE_SECURE === 'true' || isHttps,
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || 'Invalid login request.' },
      { status: 400 }
    );
  }
}

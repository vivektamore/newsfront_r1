import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  verifyAdminSessionToken,
  verifyCronBearerToken,
} from '@/lib/auth';

const READ_ONLY_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

function getPublicOrigin(req: NextRequest): string {
  const forwardedHost = req.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
  const hostHeader = req.headers.get('host')?.split(',')[0]?.trim();
  const rawHost = forwardedHost || hostHeader;
  const proto =
    req.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() ||
    req.nextUrl.protocol.replace(':', '') ||
    'https';

  if (rawHost && !rawHost.startsWith('127.0.0.1') && !rawHost.startsWith('localhost')) {
    return `${proto}://${rawHost}`;
  }

  const configuredUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.SITE_URL;
  if (configuredUrl) {
    return configuredUrl.trim().replace(/\/+$/, '');
  }

  return req.nextUrl.origin;
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const sessionToken = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const session = await verifyAdminSessionToken(sessionToken);

  // 1. Admin Login Page
  if (pathname === '/admin/login') {
    if (session) {
      return NextResponse.redirect(new URL('/admin', getPublicOrigin(req)));
    }
    const res = NextResponse.next();
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return res;
  }

  // 2. All /admin/* CMS Pages require an authenticated admin session
  if (pathname.startsWith('/admin')) {
    if (!session) {
      const loginUrl = new URL('/admin/login', getPublicOrigin(req));
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }
    const res = NextResponse.next();
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return res;
  }

  // 3. Cron / Autonomous Worker endpoint accepts admin cookie OR Bearer CRON_SECRET
  if (pathname.startsWith('/api/worker')) {
    const hasCronAuth = verifyCronBearerToken(req.headers.get('authorization'));
    if (!session && !hasCronAuth) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: admin session or valid CRON_SECRET required.' },
        { status: 401 }
      );
    }
    return NextResponse.next();
  }

  // 4. AI Generation & Settings APIs are strictly Admin-only
  if (pathname.startsWith('/api/ai') || pathname.startsWith('/api/settings')) {
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: administrator login required.' },
        { status: 401 }
      );
    }
    return NextResponse.next();
  }

  // 5. Publicly readable CMS collections: allow GET, block unauthenticated mutations
  if (
    pathname.startsWith('/api/articles') ||
    pathname.startsWith('/api/web-stories') ||
    pathname.startsWith('/api/authors')
  ) {
    if (!READ_ONLY_METHODS.has(req.method) && !session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: administrator login required for modifications.' },
        { status: 401 }
      );
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/articles/:path*',
    '/api/web-stories/:path*',
    '/api/ai/:path*',
    '/api/worker/:path*',
    '/api/settings/:path*',
    '/api/authors/:path*',
  ],
};

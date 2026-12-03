import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';
import { ADMIN_COOKIE_NAME, verifyAdminSessionToken } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category') || undefined;
  const requestedStatus = searchParams.get('status') || undefined;
  const search = searchParams.get('q') || undefined;
  const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined;

  let status = requestedStatus;
  if (requestedStatus && requestedStatus !== 'published') {
    const session = await verifyAdminSessionToken(req.cookies.get(ADMIN_COOKIE_NAME)?.value);
    if (!session) {
      status = 'published';
    }
  }

  const articles = store.getArticles({ category, status, search, limit });
  return NextResponse.json({ success: true, count: articles.length, articles });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const newArticle = store.createArticle(body);
    return NextResponse.json({ success: true, article: newArticle });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.id) {
      return NextResponse.json({ success: false, error: 'Article ID is required for update' }, { status: 400 });
    }
    const updated = store.updateArticle(body.id, body);
    return NextResponse.json({ success: true, article: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}

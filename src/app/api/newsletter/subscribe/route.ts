import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function POST(req: NextRequest) {
  try {
    let email = '';
    const contentType = req.headers.get('content-type') || '';

    if (contentType.includes('application/json')) {
      const body = await req.json();
      email = body.email;
    } else {
      const formData = await req.formData();
      email = (formData.get('email') as string) || '';
    }

    if (!email || !email.includes('@')) {
      return NextResponse.json({ success: false, error: 'Valid email required' }, { status: 400 });
    }

    store.addSubscriber(email);

    // If submitted via standard form POST, redirect back with confirmation
    const referer = req.headers.get('referer') || '/newsletter?subscribed=true';
    return NextResponse.redirect(new URL(referer, req.url));
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function GET(req: NextRequest) {
  try {
    const stories = store.getWebStories();
    return NextResponse.json({ success: true, count: stories.length, stories });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.title) {
      return NextResponse.json({ success: false, error: 'Title is required for Web Story' }, { status: 400 });
    }
    const newStory = store.createWebStory(body);
    return NextResponse.json({ success: true, story: newStory });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.id) {
      return NextResponse.json({ success: false, error: 'Web Story ID is required for update' }, { status: 400 });
    }
    const updated = store.updateWebStory(body.id, body);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Web Story not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, story: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}

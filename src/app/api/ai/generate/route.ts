import { NextRequest, NextResponse } from 'next/server';
import { generateBlogPost, AiProvider } from '@/lib/aiWriter';
import { PrimaryCategorySlug } from '@/lib/categories';

export async function POST(req: NextRequest) {
  try {
    const {
      topic,
      provider = 'openai',
      category = 'ai',
      subcategory,
      status = 'draft',
      sources,
      requirements,
    } = await req.json();

    if (!topic || !String(topic).trim()) {
      return NextResponse.json({ success: false, error: 'Topic is required' }, { status: 400 });
    }

    const result = await generateBlogPost({
      topic: String(topic).trim(),
      provider: provider as AiProvider,
      category: category as PrimaryCategorySlug,
      subcategory,
      status: status === 'published' ? 'published' : 'draft',
      sources: Array.isArray(sources) ? sources : undefined,
      requirements: requirements && typeof requirements === 'object' ? requirements : undefined,
    });

    return NextResponse.json({
      success: true,
      provider: result.providerUsed,
      mode: result.mode,
      article: result.article,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
} 
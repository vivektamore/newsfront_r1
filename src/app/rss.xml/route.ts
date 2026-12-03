import { NextResponse } from 'next/server';
import { store } from '@/lib/store';
import { getSiteUrl, SITE_NAME } from '@/lib/siteConfig';

export const dynamic = 'force-dynamic';

export async function GET() {
  const articles = store.getArticles({ limit: 50 });
  const baseUrl = getSiteUrl();

  const rssXml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${SITE_NAME} — Digital Intelligence &amp; Search Optimization</title>
  <link>${baseUrl}</link>
  <description>Rigorous telemetry and investigative reporting on AI models, search systems, and marketing performance.</description>
  <language>en-us</language>
  <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />
  ${articles
    .map(
      (a) => `
  <item>
    <title><![CDATA[${a.title}]]></title>
    <link>${baseUrl}/article/${a.slug}</link>
    <guid isPermaLink="true">${baseUrl}/article/${a.slug}</guid>
    <pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate>
    <author>${a.author.name}</author>
    <category>${a.category}</category>
    <description><![CDATA[${a.deck || a.summary}]]></description>
  </item>`
    )
    .join('')}
</channel>
</rss>`;

  return new NextResponse(rssXml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

import type { Metadata } from 'next';
import './globals.css';
import { TickerBar } from '@/components/layout/TickerBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'NewsFront — Digital Intelligence & Technology News',
  description: 'International digital publishing and market intelligence platform. Real-time telemetry on AI architectures, search systems, and marketing performance.',
  metadataBase: new URL('https://newsfront.io'),
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': [{ url: '/rss.xml', title: 'NewsFront Global RSS Feed' }],
    },
  },
  openGraph: {
    title: 'NewsFront — Digital Intelligence & Technology News',
    description: 'International digital publishing and market intelligence platform.',
    url: 'https://newsfront.io',
    siteName: 'NewsFront',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Manrope:wght@600;700;800&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
        {/* Structured Data: Organization & WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'https://newsfront.io/#organization',
                  name: 'NewsFront',
                  url: 'https://newsfront.io',
                  logo: {
                    '@type': 'ImageObject',
                    url: 'https://newsfront.io/logo.png',
                  },
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://newsfront.io/#website',
                  url: 'https://newsfront.io',
                  name: 'NewsFront',
                  publisher: {
                    '@id': 'https://newsfront.io/#organization',
                  },
                  potentialAction: {
                    '@type': 'SearchAction',
                    target: 'https://newsfront.io/search?q={search_term_string}',
                    'query-input': 'required name=search_term_string',
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="bg-[#f8f9ff] text-[#0b1c30] min-h-screen flex flex-col font-sans selection:bg-[#2563eb] selection:text-white">
        <TickerBar />
        <Header />
        <main className="flex-1 w-full">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

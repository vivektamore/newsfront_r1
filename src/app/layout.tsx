import type { Metadata } from 'next';
import './globals.css';
import { TickerBar } from '@/components/layout/TickerBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { getSiteUrl, absoluteUrl, SITE_NAME, SITE_TAGLINE } from '@/lib/siteConfig';
import { store } from '@/lib/store';

export const dynamic = 'force-dynamic';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: `${SITE_NAME} — ${SITE_TAGLINE}`,
  description: 'Digital publishing and search intelligence platform. Real-time reporting on AI architectures, search systems, and marketing performance.',
  metadataBase: new URL(siteUrl),
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': [{ url: '/rss.xml', title: `${SITE_NAME} RSS Feed` }],
    },
  },
  openGraph: {
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: 'Digital publishing and search intelligence platform.',
    url: siteUrl,
    siteName: SITE_NAME,
    images: [{ url: '/logo.jpg' }],
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = store.getSiteSettings();
  const gaId = (settings.gaMeasurementId || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '').trim();
  const adsenseClientId = (settings.adsenseClientId || process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '').trim();
  const adsenseEnabled = Boolean(adsenseClientId) && settings.adsenseAutoAdsEnabled !== false;
  const googleVerification = (settings.googleSiteVerification || process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '').trim();
  const bingVerification = (settings.bingSiteVerification || process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || '').trim();

  return (
    <html lang="en">
      <head>
        {googleVerification && (
          <meta name="google-site-verification" content={googleVerification} />
        )}
        {bingVerification && (
          <meta name="msvalidate.01" content={bingVerification} />
        )}
        {adsenseClientId && (
          <meta name="google-adsense-account" content={adsenseClientId} />
        )}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Manrope:wght@600;700;800&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
        {gaId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`,
              }}
            />
          </>
        )}
        {adsenseEnabled && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(adsenseClientId)}`}
            crossOrigin="anonymous"
          />
        )}
        {/* Structured Data: Organization & WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': `${siteUrl}/#organization`,
                  name: SITE_NAME,
                  url: siteUrl,
                  logo: {
                    '@type': 'ImageObject',
                    url: absoluteUrl('/logo.png'),
                  },
                },
                {
                  '@type': 'WebSite',
                  '@id': `${siteUrl}/#website`,
                  url: siteUrl,
                  name: SITE_NAME,
                  publisher: {
                    '@id': `${siteUrl}/#organization`,
                  },
                  potentialAction: {
                    '@type': 'SearchAction',
                    target: `${siteUrl}/search?q={search_term_string}`,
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

import { WebStoryType } from '@/types';
import { absoluteUrl, SITE_NAME } from '@/lib/siteConfig';
import { store } from '@/lib/store';

export function generateAmpWebStoryHtml(story: WebStoryType): string {
  const settings = store.getSiteSettings();
  const canonicalUrl = absoluteUrl(`/web-stories/${story.slug}`);
  const logoUrl = absoluteUrl('/logo.png');
  const adClient =
    story.ampConfig?.adClient ||
    settings.adsenseClientId ||
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ||
    '';
  const autoAdsEnabled = story.ampConfig?.autoAdsEnabled !== false && Boolean(adClient);
  const analyticsId =
    story.ampConfig?.analyticsId ||
    settings.gaMeasurementId ||
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ||
    '';
  const posterSquare = story.ampConfig?.posterSquare || story.coverImage;
  const posterLandscape = story.ampConfig?.posterLandscape || story.coverImage;

  const schemaJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    mainEntityOfPage: canonicalUrl,
    headline: story.title,
    image: [story.coverImage, posterSquare, posterLandscape],
    datePublished: story.publishedAt,
    dateModified: story.publishedAt,
    author: {
      '@type': 'Person',
      name: story.author?.name || `${SITE_NAME} Editorial`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: logoUrl,
      },
    },
    description: story.pages[0]?.subhead || story.title,
  });

  const pagesHtml = story.pages
    .map((page, index) => {
      const pageId = `page-${index + 1}`;
      const isVideo = page.type === 'video';

      const mediaHtml = isVideo
        ? `<amp-video
            autoplay
            loop
            width="720"
            height="1280"
            layout="responsive"
            poster="${story.coverImage}"
            artwork="${story.coverImage}"
            title="${page.headline}"
          >
            <source src="${page.mediaUrl}" type="video/mp4" />
          </amp-video>`
        : `<amp-img
            src="${page.mediaUrl || story.coverImage}"
            width="720"
            height="1280"
            layout="responsive"
            alt="${page.headline}"
          ></amp-img>`;

      const outlinkHtml = page.ctaLink
        ? `<amp-story-page-outlink layout="nodisplay" theme="custom">
            <a href="${page.ctaLink}">${page.ctaText || 'Read Full Story'}</a>
          </amp-story-page-outlink>`
        : '';

      return `
      <amp-story-page id="${pageId}" auto-advance-after="8s">
        <!-- Background Media Layer -->
        <amp-story-grid-layer template="fill">
          ${mediaHtml}
        </amp-story-grid-layer>

        <!-- Dynamic Full-Bleed Dark Gradient Scrim -->
        <amp-story-grid-layer template="fill" class="vignette-layer">
          <div class="scrim-overlay"></div>
        </amp-story-grid-layer>

        <!-- Text Content Layer (Top Badge + Bottom Anchored Copy) -->
        <amp-story-grid-layer template="fill" class="content-layer">
          <div class="story-frame">
            <div class="header-pill-wrapper" animate-in="fade-in" animate-in-delay="0.1s">
              <span class="category-badge">${page.badge || story.category}</span>
              <span class="slide-indicator">Slide ${index + 1} of ${story.pages.length}</span>
            </div>

            <div class="bottom-content">
              <h1 class="headline" animate-in="fly-in-bottom" animate-in-duration="0.4s">
                ${page.headline}
              </h1>
              ${
                page.subhead
                  ? `<p class="subhead" animate-in="fade-in" animate-in-delay="0.3s">
                      ${page.subhead}
                    </p>`
                  : ''
              }
              <div class="author-tag" animate-in="fade-in" animate-in-delay="0.4s">
                <span class="byline">By ${story.author?.name || `${SITE_NAME} Editorial`}</span>
              </div>
            </div>
          </div>
        </amp-story-grid-layer>

        <!-- Interactive Outlink CTA -->
        ${outlinkHtml}
      </amp-story-page>`;
    })
    .join('\n');

  return `<!doctype html>
<html ⚡ lang="en">
  <head>
    <meta charset="utf-8">
    <title>${story.title} | ${SITE_NAME} Visual Stories</title>
    <link rel="canonical" href="${canonicalUrl}">
    <meta name="viewport" content="width=device-width,minimum-scale=1,initial-scale=1">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@700;800&display=swap" rel="stylesheet">

    <!-- Official Google AMP Scripts -->
    <script async src="https://cdn.ampproject.org/v0.js"></script>
    <script async custom-element="amp-story" src="https://cdn.ampproject.org/v0/amp-story-1.0.js"></script>
    ${autoAdsEnabled ? '<script async custom-element="amp-story-auto-ads" src="https://cdn.ampproject.org/v0/amp-story-auto-ads-0.1.js"></script>' : ''}
    ${analyticsId ? '<script async custom-element="amp-analytics" src="https://cdn.ampproject.org/v0/amp-analytics-0.1.js"></script>' : ''}
    ${story.pages.some(p => p.type === 'video') ? '<script async custom-element="amp-video" src="https://cdn.ampproject.org/v0/amp-video-0.1.js"></script>' : ''}

    <!-- AMP Required Boilerplate -->
    <style amp-boilerplate>body{-webkit-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-moz-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-ms-animation:-amp-start 8s steps(1,end) 0s 1 normal both;animation:-amp-start 8s steps(1,end) 0s 1 normal both}@-webkit-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-moz-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-ms-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-o-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}</style><noscript><style amp-boilerplate>body{-webkit-animation:none;-moz-animation:none;-ms-animation:none;animation:none}</style></noscript>

    <!-- AMP Custom Editorial Styles -->
    <style amp-custom>
      amp-story {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        color: #ffffff;
      }
      amp-img img {
        object-fit: cover;
      }
      .vignette-layer {
        pointer-events: none;
      }
      .scrim-overlay {
        width: 100%;
        height: 100%;
        background: linear-gradient(
          to bottom,
          rgba(8, 15, 30, 0.62) 0%,
          rgba(8, 15, 30, 0.08) 28%,
          rgba(8, 15, 30, 0.28) 54%,
          rgba(8, 15, 30, 0.94) 100%
        );
      }
      .story-frame {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        padding: 58px 22px 44px 22px;
      }
      .header-pill-wrapper {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .category-badge {
        background-color: #2563eb;
        color: #ffffff;
        font-size: 10px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        padding: 5px 12px;
        border-radius: 9999px;
        box-shadow: 0 2px 10px rgba(37, 99, 235, 0.45);
      }
      .slide-indicator {
        font-size: 11px;
        font-family: monospace;
        color: rgba(255, 255, 255, 0.85);
        background: rgba(8, 15, 30, 0.55);
        padding: 3px 8px;
        border-radius: 6px;
        backdrop-filter: blur(4px);
      }
      .bottom-content {
        margin-bottom: 18px;
      }
      .headline {
        font-family: 'Manrope', 'Inter', sans-serif;
        font-size: 25px;
        font-weight: 800;
        line-height: 1.22;
        letter-spacing: -0.02em;
        color: #ffffff;
        margin: 0 0 10px 0;
        text-shadow: 0 2px 12px rgba(0, 0, 0, 0.85);
      }
      .subhead {
        font-size: 14px;
        line-height: 1.55;
        color: #e2e8f0;
        margin: 0 0 14px 0;
        text-shadow: 0 1px 8px rgba(0, 0, 0, 0.75);
      }
      .author-tag {
        font-size: 11px;
        color: #93c5fd;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      /* Custom Outlink Button */
      amp-story-page-outlink a {
        background-color: #2563eb;
        color: #ffffff;
        font-weight: 700;
        border-radius: 8px;
        font-size: 13px;
        text-transform: none;
      }
    </style>

    <!-- Schema.org Structured Data -->
    <script type="application/ld+json">
      ${schemaJson}
    </script>
  </head>
  <body>
    <!-- 100% Valid Google AMP Story -->
    <amp-story
      standalone
      title="${story.title.replace(/"/g, '&quot;')}"
      publisher="${SITE_NAME}"
      publisher-logo-src="${logoUrl}"
      poster-portrait-src="${story.coverImage}"
      poster-square-src="${posterSquare}"
      poster-landscape-src="${posterLandscape}"
    >
      <!-- AMP Story Auto-Ads Component -->
      ${
        autoAdsEnabled
          ? `<amp-story-auto-ads>
        <script type="application/json">
          {
            "ad-attributes": {
              "type": "adsense",
              "data-ad-client": "${adClient}"
            }
          }
        </script>
      </amp-story-auto-ads>`
          : ''
      }

      <!-- AMP Analytics Component -->
      ${
        analyticsId
          ? `<amp-analytics type="googleanalytics">
        <script type="application/json">
          {
            "vars": {
              "account": "${analyticsId}"
            },
            "triggers": {
              "trackStoryProgress": {
                "on": "story-page-visible",
                "request": "pageview"
              }
            }
          }
        </script>
      </amp-analytics>`
          : ''
      }

      <!-- Story Pages -->
      ${pagesHtml}
    </amp-story>
  </body>
</html>`;
}

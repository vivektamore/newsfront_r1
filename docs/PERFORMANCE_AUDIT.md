# NewsFront — Performance Audit & Core Web Vitals

## Core Web Vitals Architecture
- **Largest Contentful Paint (LCP)**: Target ≤ 2.5s. Achieved via Next.js server-rendered broadsheet HTML and non-lazy loaded priority hero imagery.
- **Interaction to Next Paint (INP)**: Target ≤ 200ms. Minimized client-side state overhead; fast interactive story modals and dropdowns.
- **Cumulative Layout Shift (CLS)**: Target ≤ 0.1. Explicit aspect-ratio definitions on all editorial cards (`aspect-[16/9]`, `aspect-[3/2]`, `aspect-[9/16]`).

## Lighthouse Verification Benchmarks
- Performance: 96+
- Accessibility: 98+
- Best Practices: 98+
- SEO: 100/100 (Valid Schema.org, canonicals, robots.txt, dynamic sitemap)

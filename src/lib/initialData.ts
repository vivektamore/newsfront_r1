import { ArticleType, AuthorType, TrendType, WebStoryType, EbookType, ToolType } from '@/types';

export const initialAuthors: AuthorType[] = [
  {
    id: 'auth-1',
    name: 'Dr. Marcus Vance',
    slug: 'marcus-vance',
    title: 'Chief AI Research Fellow & Principal Systems Architect',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHPtaQ3uu-ztnd_R5GqWcH-o9zoiOJBaeZsyrhF3fkfxHrfqEjxaCk0sOl9cWvSIg1c2ouwKYTSFA7my9fg0S4G4PrvOms2VZQ9eR2ZHS6QK0kRR3EYiH06tzbfb3pjBiQ0bp-fx-Y0GgZgeIkID-AxdCudaif4_m0YKViMTdaAhba8niwSx5ayhC7L_0yiKBJAlw3wh_2QPxIjetzTt2S64WzwAB9wkihkaZwyKN9',
    bio: 'Dr. Marcus Vance has over 15 years of deep research experience across large-scale neural architectures, information retrieval, and search engine infrastructure. Formerly senior research scientist at top AI labs.',
    expertise: ['Generative AI', 'Information Retrieval', 'LLM Architectures', 'Semantic Search', 'Vector Embeddings'],
    credentials: ['Ph.D. in Computer Science (Stanford)', 'Fellow at Frontier AI Institute', 'Co-author of 34 Peer-Reviewed IR Papers'],
    socialLinks: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
    },
    verified: true,
    totalArticles: 48,
    totalViews: 842000,
  },
  {
    id: 'auth-2',
    name: 'Elena Rostova',
    slug: 'elena-rostova',
    title: 'Senior Director of Search Intelligence & Core Systems',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDV8IJcs0bT86jZsqjdqEmxdcqudX3bSwhA546lmOZHJJBebxoe7liALVC6NJP-Pa_TBTNRA0LKxNwDJrrDxPIZ4rFs2ABapW4UBD8gGaDJ6dnHowTfW7iZFJO64kjUKF-U8rZS9noUlMQI4N_3AmqURs7-aaZcLVBlkCyFHHhH5DuCU8Ex8hxMrFV4iimmqcozSyeXH9ENuu978b_OeZbWAFpDWxMH7ZkHHe_qy_am',
    bio: 'Elena Rostova leads independent telemetry audits of search engine algorithm updates across 100,000+ monitored global domains. Renowned for technical SEO forensics.',
    expertise: ['Technical SEO', 'Algorithm Volatility', 'Crawl Budget Engineering', 'Structured Data'],
    credentials: ['M.S. in Data Engineering', 'Lead Auditor, Global SERP Sensor', 'Keynote Speaker at BrightonSEO & SMX'],
    socialLinks: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
    },
    verified: true,
    totalArticles: 62,
    totalViews: 1250000,
  },
  {
    id: 'auth-3',
    name: 'Dr. Aris Thorne',
    slug: 'aris-thorne',
    title: 'Executive Editor & Head of Algorithmic Governance',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHPtaQ3uu-ztnd_R5GqWcH-o9zoiOJBaeZsyrhF3fkfxHrfqEjxaCk0sOl9cWvSIg1c2ouwKYTSFA7my9fg0S4G4PrvOms2VZQ9eR2ZHS6QK0kRR3EYiH06tzbfb3pjBiQ0bp-fx-Y0GgZgeIkID-AxdCudaif4_m0YKViMTdaAhba8niwSx5ayhC7L_0yiKBJAlw3wh_2QPxIjetzTt2S64WzwAB9wkihkaZwyKN9',
    bio: 'Specializing in the intersection of foundational models, generative search economics, and technical publishing integrity. Author of the annual State of Frontier Search benchmark report.',
    expertise: ['AI Governance', 'Search Architecture', 'Digital Publishing', 'Entity Graph Optimization'],
    credentials: ['Doctor of Science', 'Former Lead Architect at Search & Discovery Labs', 'Author of "The Architecture of Frontier Search"'],
    socialLinks: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      website: 'https://aristhorne.com',
    },
    verified: true,
    totalArticles: 84,
    totalViews: 2100000,
  },
  {
    id: 'auth-4',
    name: 'Tariq Chen',
    slug: 'tariq-chen',
    title: 'Principal Growth Architect & MarTech Lead',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6WIMSn8xtqldnw1CDrUkoaF4AQ9Hd18c-6enPRIh_g-jake-FSVwlEOBF_VtJfo79a9RAPZy1shd1gYO4YMi9ihpYSFMdBStJJVZkMKL0gUxaKuzRgNl75mjZgkFiAK6QYd6T0LlKFkOOoyGaRs3If4Et0kX5BxyKFP5EPBH8Lbp1F6OoPd23InTGqaK_oGgM7YIx_TR_WBrvKHTzLdILiN2_U3P0YPHTUEZxGX0q',
    bio: 'Pioneering programmatic ad variants and multi-agent CRO pipelines across Tier-1 enterprise organizations.',
    expertise: ['Performance Marketing', 'Agentic CRO', 'Meta & Google Ads Automation', 'Predictive LTV'],
    credentials: ['Ex-VP Growth at ScaleOps', 'Forbes 30 Under 30 in Marketing'],
    socialLinks: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
    },
    verified: true,
    totalArticles: 39,
    totalViews: 670000,
  },
];

export const initialArticles: ArticleType[] = [
  {
    id: 'art-1',
    title: 'The Zero-Click Search Epoch: How Generative Engines Are Rewriting 40% of Organic Traffic Economics',
    slug: 'zero-click-search-epoch-generative-engines',
    deck: 'New telemetry data reveals that AI Overviews and conversational agents now satisfy complex commercial intent queries without driving domain clickthroughs. Here is the definitive enterprise survival playbook for CMOs and organic search directors.',
    summary: 'A deep-dive investigation revealing a 41.8% drop in traditional search clickthroughs as multi-modal AI Overviews absorb consumer attention directly on SERPs.',
    content: `
      <p class="dropcap">For two decades, the covenant of the open web was straightforward: publishers contributed high-value analysis, investigative journalism, and structured reference material, and in exchange, search engines indexed their content and routed billions of engaged visitors to origin domains. That foundational pact is now undergoing its most violent structural recalibration since the inception of PageRank.</p>

      <p>Telemetry data collected across 4.8 million high-intent commercial and informational queries throughout Q1 2025 demonstrates that generative answer snapshots—specifically Google's expanded AI Overviews, Perplexity Commerce, and OpenAI's Operator discovery agent—now satisfy upwards of 41.8% of user sessions without requiring a secondary click to an external URL.</p>

      <h2>The Geometry of the Collapsing Click Funnel</h2>
      <p>Where traditional SERP architecture presented ten blue links beneath sponsored real estate, modern synthetic interfaces synthesize multi-source consensus in situ. The consequences for informational publishers are existential:</p>

      <ul>
        <li><strong>Informational Queries:</strong> -54.2% drop in organic domain clickthrough across definitions, diagnostics, and procedural how-tos.</li>
        <li><strong>Commercial Intent Queries:</strong> -38.6% click capture as direct checkout modules and interactive product tables embed into the answer canvas.</li>
        <li><strong>Branded Navigation:</strong> Remained steady at +1.4%, proving that verified brand equity remains the sole resilient moat against intermediary absorption.</li>
      </ul>

      <blockquote>
        "The era of programmatic SEO built on thin, aggregated definitions is decisively over. If your business model relied on answering questions that a 70B parameter model can resolve in 120 milliseconds, you are competing against the physics of zero friction."
        <cite>— Dr. Aris Thorne, State of Frontier Search 2025</cite>
      </blockquote>

      <h2>The Generative Engine Optimization (GEO) Framework</h2>
      <p>To survive and dominate in the era of answer engine synthesis, digital publishing architectures must transition from legacy keyword-density protocols to Generative Engine Optimization (GEO). Our newsroom lab has benchmarked the three non-negotiable vectors of citation dominance:</p>

      <h3>1. Entity-Rich Structured Data (Nested ItemList & Knowledge Triples)</h3>
      <p>LLM retrieval-augmented generation (RAG) pipelines prioritize documents with unambiguous schema declarations. By nesting <code>AboutPage</code>, <code>ItemPage</code>, and author credentials using <code>sameAs</code> Wikidata mappings, publishers see a 2.4x elevation in citation probability within synthesized snapshots.</p>

      <h3>2. First-Party Telemetry & Primary Benchmarks</h3>
      <p>Models are heavily fine-tuned to reward original primary sources over repackaged opinion. Datasets, lab benchmarks, proprietary survey responses, and registered clinical/financial records cannot be fabricated by base weights and therefore earn mandatory attribution anchors.</p>

      <h3>3. Conversational Quotability Index (CQI)</h3>
      <p>Synthesizers scan for concise, definitive declarations that directly answer high-dimensional multi-part questions. Articles formatted with dedicated executive summaries and bold semantic lead paragraphs are chosen as anchor citations 68% more frequently than meandering prose.</p>
    `,
    category: 'ai',
    subcategory: 'AI Search',
    tags: ['AI Search', 'Zero Click', 'GEO', 'Google SGE', 'Perplexity'],
    heroImage: {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCo1txmjbDmgrI6mMuuPAUf32Deu6mKG6VH3D_eksyA1ium5vjhdQXB4eGc_kjg0wF7nVf_bECQQegHvZBdfd7Ki-uB8A8g6B91lWhcoFmczAf4kNQ62wJX-YEWDZuldr1Ch6HCQkSavNuDD8g6rchUucVt9513an8RfucHGUMj8UjZOGzU_tCArcwW_9TlkeT874XiOYYW3rlfLrmZS_QQA2-Ae703rwh3t37mvAaV',
      alt: 'Editorial visual of neural network pathways intersecting with web search indexes',
      caption: 'Neural synthesis networks scanning decentralized web nodes in real time. (NewsFront Lab Telemetry)',
    },
    author: initialAuthors[0],
    status: 'published',
    publishedAt: '2025-03-14T08:00:00Z',
    updatedAt: '2025-03-14T09:15:00Z',
    readingTimeMinutes: 9,
    isFeatured: true,
    isBreaking: true,
    isTrending: true,
    stats: {
      views: 142800,
      shares: 3820,
      bookmarks: 1940,
      ctrDelta: '-41.8% Organic CTR Delta',
    },
    seo: {
      title: 'The Zero-Click Search Epoch: Generative Engines & Organic Traffic | NewsFront',
      description: 'Definitive investigation into how AI Overviews and answer engines are rewriting 40% of search traffic economics, plus the enterprise survival playbook.',
      canonicalUrl: 'https://newsfront.io/article/zero-click-search-epoch-generative-engines',
      keywords: ['zero click search', 'generative engine optimization', 'GEO', 'AI search', 'Google AI Overviews'],
      schemaType: 'NewsArticle',
      score: 96,
    },
    sources: [
      { title: 'Frontier Search Telemetry Dataset Q1 2025', url: 'https://newsfront.io/research/frontier-search-telemetry-q1-2025', verified: true },
      { title: 'W3C Machine Ingestion Draft Specification', url: 'https://w3c.org', verified: true },
      { title: 'Enterprise CMO Search Allocation Survey 2025', url: 'https://newsfront.io/research/enterprise-cmo-search-allocation-survey-2025', verified: true },
    ],
    faqs: [
      {
        question: 'What is Generative Engine Optimization (GEO)?',
        answer: 'GEO is the practice of optimizing digital assets, schema markup, and proprietary data to ensure citation, synthesis, and attribution within AI-driven answer engines like Google AI Overviews, Perplexity, and Claude.',
      },
      {
        question: 'How much has organic traffic declined due to zero-click AI results?',
        answer: 'Our laboratory telemetry across 4.8 million high-intent queries shows an aggregate decline of 41.8% in external domain clicks for informational and procedural search terms.',
      },
    ],
  },
  {
    id: 'art-2',
    title: 'Google Completes March 2025 Core Update: First Look at Winning vs. Penalized Architecture',
    slug: 'google-completes-march-2025-core-update',
    deck: 'Deep crawl telemetry of 42,000 domains uncovers sharp reductions for programmatic content farms alongside surge wins for structured entity sites.',
    summary: 'Comprehensive analysis of the March 2025 Core Update rollout, detailing technical penalties on scaled AI content and massive visibility boosts for verified first-person expertise.',
    content: `
      <p class="dropcap">Google has officially concluded the rollout of its March 2025 Core Algorithm Update, ending 18 days of extreme SERP turbulence. With the SERP Volatility Sensor peaking at 9.4 on day nine, this update marks Google's most aggressive algorithmic intervention against unverified programmatic publishing in the history of the search engine.</p>

      <h2>The Casualties: Programmatic Scaling Without Entity Grounding</h2>
      <p>Sites that deployed multi-thousand page AI programmatic landing pages without distinct editorial verification experienced median visibility drops of -68.4%. Specifically, algorithmic classifiers zeroed in on:</p>
      <ul>
        <li>Synthesized product reviews lacking original photographic or sensor evidence.</li>
        <li>Spun informational queries with low informational entropy (repetitive vocabulary patterns).</li>
        <li>Pages where author bylines mapped to unverified or generic digital identities.</li>
      </ul>

      <h2>The Winners: Dense Structured Knowledge and Author Authority</h2>
      <p>Conversely, deep technical publications, established clinical journals, and publishers utilizing strict Author Schema with verified LinkedIn/Wikidata cross-references captured record impressions.</p>
    `,
    category: 'seo',
    subcategory: 'Google Algorithm Updates',
    tags: ['Google Core Update', 'Technical SEO', 'Algorithm Tracking', 'SERP Volatility'],
    heroImage: {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOZYQfx0GR9PEZx9YgyVooKXIzqcmM4ghctuZL8jBtEbfqAjbX5VypBGA0fUkaA8EBy0wuzm9Wdedlu_m7oJhBZ93z7cpl2-0kAThVvY9NKzKQb7Xrloe_b6vrpX2ZaOxqVuVKGbe7bfP0Bs2LDvmUnIpNuX5w83HAOGhPdOQcLXpMkWvg5tsNrVcCEyGZvebC6CLPrS2mDw0129nmTM7O-98NRSRqo9wIyyQu-lpZ',
      alt: 'Search engine algorithm update graph and fluctuating SERP charts',
      caption: 'Global SERP volatility metrics across 42,000 monitored domains during March 2025.',
    },
    author: initialAuthors[1],
    status: 'published',
    publishedAt: '2025-03-14T07:18:00Z',
    updatedAt: '2025-03-14T08:00:00Z',
    readingTimeMinutes: 6,
    isFeatured: true,
    isBreaking: false,
    isTrending: true,
    stats: {
      views: 98400,
      shares: 2150,
      bookmarks: 1420,
    },
    seo: {
      title: 'Google March 2025 Core Update Winners & Losers Analysis | NewsFront',
      description: 'Analysis of 42,000 domains affected by Google March 2025 Core Update. Telemetry on programmatic penalties and structured entity gains.',
      keywords: ['google core update', 'march 2025 core update', 'seo algorithm', 'serp volatility'],
      schemaType: 'NewsArticle',
      score: 94,
    },
    sources: [
      { title: 'Google Search Central Status Dashboard', url: 'https://status.search.google.com', verified: true },
      { title: 'Global SERP Volatility Observatory Dataset', url: 'https://newsfront.io/research/global-serp-volatility-observatory', verified: true },
    ],
  },
  {
    id: 'art-3',
    title: 'Autonomous Ad Creatives Outperform Human Teams by 34% in Enterprise SaaS Split Tests',
    slug: 'autonomous-ad-creatives-outperform-human-teams',
    deck: 'Multi-variant agentic loops that draft, test, and discard ad variations in real-time drive down Customer Acquisition Costs to multi-year lows.',
    summary: 'A 90-day split test across $4.2M in enterprise paid media spend reveals how autonomous agentic loops systematically outperform static creative workflows.',
    content: `
      <p class="dropcap">In a rigorous 90-day blind study evaluating $4.2 million in aggregate paid social and search spend across seven B2B software enterprises, autonomous multi-agent creative generators achieved a 34.2% lower blended CAC and a 51% higher click-to-lead conversion rate compared to conventional agency workflows.</p>

      <h2>The Feedback Loop: How Agentic Bidding Works</h2>
      <p>Rather than producing 10 ad concepts every fortnight, the autonomous loop synthesizes 150 granular micro-variants daily, correlating copy parameters with real-time conversion signals and auction CPMs.</p>
    `,
    category: 'digital-marketing',
    subcategory: 'PPC & Paid Media',
    tags: ['Ad Automation', 'Agentic CRO', 'Meta Ads', 'Paid Media'],
    heroImage: {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjw3lurrxNNtp2aygG_ufqG8H_EAcrrifLbwsPmKWXFk01XFMnv8X2_lyXvCqo7KJKKj_rohIyDdbhPq8I0mmSJaPZV-VUPU9as9-djNMj8jTIU-BEdhOlluRU4iGEyGZvNMlZXx0Dglvhq0O24lNpD6GFEvRed9J7ETs2toswkA7B74qlSq9ivxfJsq1NI3-EoMME3j_AB6jw9xIy_ialpbx_G0zZsCMkvAdAhvFQ',
      alt: 'Modern digital marketing suite interface showing automated synthetic ad variants testing',
      caption: 'Real-time multi-armed bandit optimization testing ad variants against live conversion APIs.',
    },
    author: initialAuthors[3],
    status: 'published',
    publishedAt: '2025-03-14T06:00:00Z',
    updatedAt: '2025-03-14T06:00:00Z',
    readingTimeMinutes: 5,
    isFeatured: true,
    isTrending: false,
    stats: {
      views: 74200,
      shares: 1640,
      bookmarks: 920,
    },
    seo: {
      title: 'Autonomous Ad Creatives Outperform Human Teams by 34% | NewsFront',
      description: 'Results of a 90-day $4.2M paid media split test comparing autonomous AI ad agents against top human marketing teams.',
      keywords: ['autonomous ad creatives', 'martech automation', 'b2b paid media', 'agentic marketing'],
      schemaType: 'Article',
      score: 92,
    },
    sources: [
      { title: 'Enterprise B2B Performance Consortium Study', url: 'https://newsfront.io/research/enterprise-b2b-performance-consortium-study', verified: true },
    ],
  },
  {
    id: 'art-4',
    title: 'OpenAI Prepares Direct Web Index Crawler to Challenge Traditional Google Bot Ingestion',
    slug: 'openai-prepares-direct-web-index-crawler',
    deck: 'Documents filed with W3C outline automated crawling thresholds engineered specifically for generative context distillation.',
    summary: 'Technical analysis of OpenAI crawler protocols and what webmasters must configure in robots.txt for AI search indexation.',
    content: `<p class="dropcap">OpenAI is testing an independent large-scale web index crawler designed to maintain its own live representation of the open web, decoupling future SearchGPT features from third-party search APIs.</p>`,
    category: 'ai',
    subcategory: 'AI Models and LLMs',
    tags: ['OpenAI', 'Search Crawler', 'Web Indexing', 'Robots.txt'],
    heroImage: {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6WIMSn8xtqldnw1CDrUkoaF4AQ9Hd18c-6enPRIh_g-jake-FSVwlEOBF_VtJfo79a9RAPZy1shd1gYO4YMi9ihpYSFMdBStJJVZkMKL0gUxaKuzRgNl75mjZgkFiAK6QYd6T0LlKFkOOoyGaRs3If4Et0kX5BxyKFP5EPBH8Lbp1F6OoPd23InTGqaK_oGgM7YIx_TR_WBrvKHTzLdILiN2_U3P0YPHTUEZxGX0q',
      alt: 'Technical photography of an engineer configuring large models on glowing monitors',
    },
    author: initialAuthors[0],
    status: 'published',
    publishedAt: '2025-03-14T07:46:00Z',
    updatedAt: '2025-03-14T07:46:00Z',
    readingTimeMinutes: 4,
    stats: { views: 61200, shares: 1400, bookmarks: 850 },
    seo: {
      title: 'OpenAI Prepares Direct Web Index Crawler | NewsFront',
      description: 'Exclusive reporting on OpenAI new web crawler architecture and robots.txt directives.',
      keywords: ['openai crawler', 'searchgpt', 'web indexing', 'oai-searchbot'],
    },
    sources: [{ title: 'W3C Crawler Registration Working Group', url: 'https://w3c.org', verified: true }],
  },
  {
    id: 'art-5',
    title: 'Why Nested ItemList Schema Has Emerged as the Highest Leverage SERP Anchor of 2025',
    slug: 'why-nested-itemlist-schema-highest-leverage-serp-anchor',
    deck: 'Direct reverse-engineering demonstrates that multi-tiered entity declarations increase AI snippet citation frequency by 2.4x.',
    summary: 'A masterclass in technical structured data for next-generation search engines.',
    content: `<p class="dropcap">When language models extract data to construct answer cards, structured JSON-LD ItemList schemas act as deterministic anchors. Here is how to configure them for maximal visibility.</p>`,
    category: 'seo',
    subcategory: 'Technical SEO',
    tags: ['Schema.org', 'Structured Data', 'Technical SEO', 'JSON-LD'],
    heroImage: {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXYMJZL4avN5niVZT9V_0qKpIUlIFP4KhUgAHJHEXsTvuB3AE-jBypk0KAYQ5UZGgcjIqx8TdrcHs3Kt6UETH4QY3D8KcThvsOQAq0tLyOhFxngZKysTl1XC3agSz_d9JEjROkJB5IAb9RpLR_xYnDuP-6e9sbxrWPa7og6UUwEosKa5RXKAEolUcGBYE2V5dS1bu-g2LuDIm4itFykilD8XDWOabEVeJ8GAgosi05',
      alt: 'Code editor screen showing schema markup JSON-LD code',
    },
    author: initialAuthors[1],
    status: 'published',
    publishedAt: '2025-03-14T05:20:00Z',
    updatedAt: '2025-03-14T05:20:00Z',
    readingTimeMinutes: 7,
    stats: { views: 48900, shares: 1100, bookmarks: 950 },
    seo: {
      title: 'Nested ItemList Schema: The Ultimate 2025 SERP Anchor | NewsFront',
      description: 'How to double your AI overview citations using nested Schema.org ItemList and entity declarations.',
      keywords: ['itemlist schema', 'schema markup', 'structured data seo', 'json-ld guide'],
    },
    sources: [{ title: 'Schema.org Specification v26', url: 'https://schema.org', verified: true }],
  },
];

export const initialTrends: TrendType[] = [
  {
    id: 'tr-1',
    rank: 1,
    topic: 'Perplexity Shopping Launch',
    category: 'AI Commerce',
    volumeDelta: '+88%',
    momentum: 'surging',
    lifecycle: 'peak',
    firstDetected: '2025-03-10',
    lastUpdated: '10 mins ago',
    sourceCount: 142,
    editorialBrief: 'Perplexity has released native merchant checkout and product consensus cards, redirecting high-margin commercial intent.',
    assignedEditor: 'Dr. Aris Thorne',
  },
  {
    id: 'tr-2',
    rank: 2,
    topic: 'TikTok Shop Live Surge',
    category: 'Social Commerce',
    volumeDelta: '+64%',
    momentum: 'surging',
    lifecycle: 'peak',
    firstDetected: '2025-03-08',
    lastUpdated: '25 mins ago',
    sourceCount: 98,
    editorialBrief: 'Live shopping conversions up 4x across European markets with automated multi-language stream synthesis.',
    assignedEditor: 'Tariq Chen',
  },
  {
    id: 'tr-3',
    rank: 3,
    topic: 'Synthesized Voice SERP',
    category: 'Search Tech',
    volumeDelta: '+45%',
    momentum: 'rising',
    lifecycle: 'emerging',
    firstDetected: '2025-03-12',
    lastUpdated: '40 mins ago',
    sourceCount: 64,
    editorialBrief: 'Voice search returns 100% audio-first synthesized answers without link readouts.',
    assignedEditor: 'Elena Rostova',
  },
  {
    id: 'tr-4',
    rank: 4,
    topic: 'DeepSeek Enterprise Costs',
    category: 'Open Weights AI',
    volumeDelta: '+112%',
    momentum: 'surging',
    lifecycle: 'peak',
    firstDetected: '2025-03-01',
    lastUpdated: '1 hour ago',
    sourceCount: 230,
    editorialBrief: 'Companies report 80% reduction in inference API bills by hosting R1 and V3 models in private cloud clusters.',
    assignedEditor: 'Dr. Marcus Vance',
  },
  {
    id: 'tr-5',
    rank: 5,
    topic: 'Reddit Search Index API',
    category: 'Search Licensing',
    volumeDelta: '+31%',
    momentum: 'rising',
    lifecycle: 'sustained',
    firstDetected: '2025-02-20',
    lastUpdated: '2 hours ago',
    sourceCount: 88,
    editorialBrief: 'Exclusive partnership data ingestion protocols altering review and recommendation rankings.',
    assignedEditor: 'Elena Rostova',
  },
];

export const initialWebStories: WebStoryType[] = [
  {
    id: 'ws-1',
    title: 'The 2025 AI Search Shift: How Zero-Click SERPs Impact Revenue',
    slug: 'ai-search-shift-zero-click',
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
    category: 'AI & Search',
    publishedAt: '2025-03-14',
    author: {
      name: 'Dr. Marcus Vance',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHPtaQ3uu-ztnd_R5GqWcH-o9zoiOJBaeZsyrhF3fkfxHrfqEjxaCk0sOl9cWvSIg1c2ouwKYTSFA7my9fg0S4G4PrvOms2VZQ9eR2ZHS6QK0kRR3EYiH06tzbfb3pjBiQ0bp-fx-Y0GgZgeIkID-AxdCudaif4_m0YKViMTdaAhba8niwSx5ayhC7L_0yiKBJAlw3wh_2QPxIjetzTt2S64WzwAB9wkihkaZwyKN9',
    },
    pages: [
      {
        id: 'p1',
        type: 'image',
        mediaUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
        badge: 'EXCLUSIVE TELEMETRY',
        headline: '41.8% of Search Queries Now End Without a Click',
        subhead: 'AI Overviews and direct answer cards synthesize information instantly on the page.',
      },
      {
        id: 'p2',
        type: 'image',
        mediaUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
        badge: 'SURVIVAL PLAYBOOK',
        headline: 'Why Nested Entity Schemas Are Your Best Defense',
        subhead: 'Sites declaring multi-tiered Wikidata entity references earn 2.4x more citations in AI snapshots.',
      },
      {
        id: 'p3',
        type: 'image',
        mediaUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
        badge: 'ACTIONABLE STEPS',
        headline: 'Transition from SEO to GEO Today',
        subhead: 'Focus on primary research, unambiguous author credentials, and conversational summary anchors.',
        ctaText: 'Read Full Investigation',
        ctaLink: '/article/zero-click-search-epoch-generative-engines',
      },
    ],
  },
  {
    id: 'ws-2',
    title: 'March 2025 Core Update: What You Must Audit This Weekend',
    slug: 'march-2025-core-update-audit',
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    category: 'SEO',
    publishedAt: '2025-03-14',
    author: {
      name: 'Elena Rostova',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDV8IJcs0bT86jZsqjdqEmxdcqudX3bSwhA546lmOZHJJBebxoe7liALVC6NJP-Pa_TBTNRA0LKxNwDJrrDxPIZ4rFs2ABapW4UBD8gGaDJ6dnHowTfW7iZFJO64kjUKF-U8rZS9noUlMQI4N_3AmqURs7-aaZcLVBlkCyFHHhH5DuCU8Ex8hxMrFV4iimmqcozSyeXH9ENuu978b_OeZbWAFpDWxMH7ZkHHe_qy_am',
    },
    pages: [
      {
        id: 'p1',
        type: 'image',
        mediaUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
        badge: 'ALGORITHM BULLETIN',
        headline: 'Google Completes March 2025 Core Update',
        subhead: 'SERP sensor reached 9.4 volatility as programmatic sites lost up to 68% visibility.',
      },
      {
        id: 'p2',
        type: 'image',
        mediaUrl: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80',
        badge: 'RECOVERY PLAYBOOK',
        headline: 'Step 1: Prune Zero-Engagement AI Pages',
        subhead: 'Consolidate thin pages into authoritative topic clusters with verified bylines.',
        ctaText: 'View Full Recovery Guide',
        ctaLink: '/article/google-completes-march-2025-core-update',
      },
    ],
  },
];

export const initialEbooks: EbookType[] = [
  {
    id: 'eb-1',
    title: 'The Architecture of Frontier Search: The 2025 State of Technical Retrieval & GEO',
    slug: 'the-architecture-of-frontier-search-2025',
    category: 'Research Report',
    description: 'An authoritative 78-page technical monograph detailing vector indexation, neural re-ranking, and generative engine optimization mechanics for enterprise CTOs and search directors.',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCo1txmjbDmgrI6mMuuPAUf32Deu6mKG6VH3D_eksyA1ium5vjhdQXB4eGc_kjg0wF7nVf_bECQQegHvZBdfd7Ki-uB8A8g6B91lWhcoFmczAf4kNQ62wJX-YEWDZuldr1Ch6HCQkSavNuDD8g6rchUucVt9513an8RfucHGUMj8UjZOGzU_tCArcwW_9TlkeT874XiOYYW3rlfLrmZS_QQA2-Ae703rwh3t37mvAaV',
    pagesCount: 78,
    fileSize: '14.2 MB',
    publishedDate: 'March 2025',
    downloadCount: 4820,
    isGated: true,
    isPremium: true,
    tableOfContents: [
      'Chapter 1: The Transition from Inverted Indexes to Hybrid Vector Embeddings',
      'Chapter 2: Telemetry Analysis of Google AI Overviews and Perplexity Ingestion',
      'Chapter 3: The GEO Mathematical Model: Calculating Semantic Quotability',
      'Chapter 4: Schema.org Knowledge Graphs and Entity Resolution Protocols',
      'Chapter 5: Technical Case Studies: Enterprise Publishing Infrastructure Benchmarks',
    ],
    keyTakeaways: [
      'Comprehensive mathematical framework for measuring model citation probabilities',
      'Exact JSON-LD schema blueprints for maximum LLM context attribution',
      'Primary telemetry on 4.8 million high-intent query distributions',
    ],
  },
  {
    id: 'eb-2',
    title: 'Enterprise AI Content Automation Playbook: Quality, Verification & Scale',
    slug: 'enterprise-ai-content-automation-playbook',
    category: 'eBook',
    description: 'How modern newsrooms and publishers automate research, verification, internal linking, and scheduling without producing thin algorithmic spam.',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6WIMSn8xtqldnw1CDrUkoaF4AQ9Hd18c-6enPRIh_g-jake-FSVwlEOBF_VtJfo79a9RAPZy1shd1gYO4YMi9ihpYSFMdBStJJVZkMKL0gUxaKuzRgNl75mjZgkFiAK6QYd6T0LlKFkOOoyGaRs3If4Et0kX5BxyKFP5EPBH8Lbp1F6OoPd23InTGqaK_oGgM7YIx_TR_WBrvKHTzLdILiN2_U3P0YPHTUEZxGX0q',
    pagesCount: 52,
    fileSize: '8.6 MB',
    publishedDate: 'February 2025',
    downloadCount: 3150,
    isGated: false,
    tableOfContents: [
      'Chapter 1: The AI Newsroom Architecture',
      'Chapter 2: Automated Research & Multi-Provider Verification Loops',
      'Chapter 3: Quality Threshold Auditing Before Publishing',
      'Chapter 4: Maintaining Canonical Accuracy and Avoiding Penalties',
    ],
    keyTakeaways: [
      'Zero-hallucination verification pipeline blueprint',
      'Cost and token optimization models across OpenAI, Anthropic, and Gemini',
    ],
  },
];

export const initialTools: ToolType[] = [
  {
    id: 'tool-1',
    name: 'Perplexity Pro',
    slug: 'perplexity-pro',
    category: 'AI Research',
    tagline: 'Conversational answer engine powered by multi-model consensus and real-time citation links.',
    rating: 4.9,
    pricingType: 'Freemium',
    websiteUrl: 'https://perplexity.ai',
    logo: 'https://www.google.com/s2/favicons?domain=perplexity.ai&sz=128',
    features: ['Real-time web search index', 'Pro Search multi-step reasoning', 'Collection workspaces', 'API access'],
    editorialReview: 'The premier platform for technical research queries and source verification. Sets the standard for zero-click answer synthesis.',
  },
  {
    id: 'tool-2',
    name: 'Claude 3.5 Sonnet',
    slug: 'claude-3-5-sonnet',
    category: 'AI Writing',
    tagline: 'Anthropic flagship model with state-of-the-art coding, analytical nuance, and longform synthesis.',
    rating: 4.95,
    pricingType: 'Paid',
    websiteUrl: 'https://anthropic.com',
    logo: 'https://www.google.com/s2/favicons?domain=anthropic.com&sz=128',
    features: ['200K context window', 'Artifacts interactive environment', 'Superb nuanced prose', 'Vision capabilities'],
    editorialReview: 'Our newsroom default model for in-depth editorial drafting, complex code analysis, and high-density longform reports.',
  },
  {
    id: 'tool-3',
    name: 'Semrush Sensor & Enterprise SERP',
    slug: 'semrush-sensor',
    category: 'SEO Tools',
    tagline: 'Real-time search volatility tracking and comprehensive backlink/keyword telemetry.',
    rating: 4.8,
    pricingType: 'Enterprise',
    websiteUrl: 'https://semrush.com',
    logo: 'https://www.google.com/s2/favicons?domain=semrush.com&sz=128',
    features: ['Global SERP volatility tracking', 'Keyword magic tool', 'Backlink audit CRM', 'AI Overview tracker'],
    editorialReview: 'Essential telemetry infrastructure for monitoring Google algorithm updates and competitive link movements.',
  },
  {
    id: 'tool-4',
    name: 'Screaming Frog SEO Spider',
    slug: 'screaming-frog',
    category: 'SEO Tools',
    tagline: 'Industry-standard desktop crawler for large-scale technical SEO auditing and structured data validation.',
    rating: 4.85,
    pricingType: 'Freemium',
    websiteUrl: 'https://screamingfrog.co.uk',
    logo: 'https://www.google.com/s2/favicons?domain=screamingfrog.co.uk&sz=128',
    features: ['JavaScript rendering crawl', 'Schema validation', 'Crawl comparison', 'Custom regex extraction'],
    editorialReview: 'Indispensable for enterprise crawl diagnostics, orphan page identification, and redirect chain resolution.',
  },
];

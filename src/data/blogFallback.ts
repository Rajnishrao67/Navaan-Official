export interface PortableTextSpan {
  _type: "span";
  _key: string;
  text: string;
  marks?: string[];
}

export interface PortableTextMarkDef {
  _key: string;
  _type: string;
  href?: string;
}

export interface PortableTextBlock {
  _type: "block" | "image";
  _key: string;
  style?: "normal" | "h2" | "h3" | "h4" | "blockquote";
  listItem?: "bullet" | "number";
  children?: PortableTextSpan[];
  markDefs?: PortableTextMarkDef[];
  assetRef?: string;
  alt?: string;
  caption?: string;
}

export interface BlogCategory {
  title: string;
  slug: string;
}

export interface BlogAuthor {
  name: string;
  role: string;
  bio?: string;
  imageRef?: string | null;
  localPhoto?: string;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  featured: boolean;
  publishedAt: string;
  readTime: number;
  seoTitle?: string;
  seoDescription?: string;
  mainImage?: {
    assetRef?: string | null;
    localUrl?: string;
    alt: string;
  };
  author: BlogAuthor;
  categories: BlogCategory[];
  body?: PortableTextBlock[];
  isSample?: boolean;
}

/**
 * Starter editorial essays displayed until NEXT_PUBLIC_SANITY_PROJECT_ID is configured.
 * Once Sanity is connected, live CMS posts automatically replace these.
 */
export const fallbackBlogPosts: BlogPost[] = [
  {
    _id: "sample-integrated-growth-system",
    title: "Why Fragmented Marketing Vendors Quietly Tax Founder Growth",
    slug: "why-fragmented-marketing-vendors-tax-founder-growth",
    excerpt:
      "Hiring separate agencies for brand design, paid acquisition, and web execution creates hidden coordination drag. Here is how integrated growth architecture restores velocity.",
    featured: true,
    publishedAt: "2026-11-18T09:00:00Z",
    readTime: 6,
    author: {
      name: "Kartik Sagar",
      role: "Founding Member & CBO",
      localPhoto: "/images/team/kartik-sagar.jpg",
      bio: "Kartik drives growth fulfilment, commercial operations, and scalable execution systems at WestMount Solutions.",
    },
    categories: [
      { title: "Growth Strategy", slug: "growth-strategy" },
      { title: "Brand Systems", slug: "brand-systems" },
    ],
    isSample: true,
    body: [
      {
        _type: "block",
        _key: "b1",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "s1",
            text: "Most high-growth companies do not stall from a shortage of creative firepower or media budget. They stall in the seams between disconnected vendors — a brand studio working in isolation from performance buyers, a web agency optimizing aesthetics over conversion telemetry, and executive LinkedIn channels saying something completely different from paid landing pages.",
          },
        ],
      },
      {
        _type: "block",
        _key: "b2",
        style: "h2",
        children: [
          {
            _type: "span",
            _key: "s2",
            text: "The Coordination Tax on Executive Bandwidth",
          },
        ],
      },
      {
        _type: "block",
        _key: "b3",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "s3",
            text: "When a founder manages four external retainers, the founder inadvertently becomes the chief integration officer. Weekly status calls multiply while pipeline accountability diffuses: creative blames media targeting, media blames landing page conversion, and nobody owns the end-to-end commercial outcome.",
          },
        ],
      },
      {
        _type: "block",
        _key: "b4",
        style: "blockquote",
        children: [
          {
            _type: "span",
            _key: "s4",
            text: "Growth compounds only when positioning, creative velocity, web performance, and distribution share a single feedback loop.",
          },
        ],
      },
      {
        _type: "block",
        _key: "b5",
        style: "h2",
        children: [
          {
            _type: "span",
            _key: "s5",
            text: "Operating Brand and Demand as One System",
          },
        ],
      },
      {
        _type: "block",
        _key: "b6",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "s6",
            text: "At WestMount Solutions, every engagement starts by locking the commercial narrative first, then translating that positioning simultaneously into founder authority, modular design assets, high-speed web pages, and performance campaigns. One sprint rhythm, one telemetry layer, and direct partner accountability.",
          },
        ],
      },
    ],
  },
  {
    _id: "sample-founder-personal-branding",
    title: "Founder Credibility as an Enterprise Distribution Moat",
    slug: "founder-credibility-as-an-enterprise-distribution-moat",
    excerpt:
      "Before institutional buyers read a pitch deck or book a discovery call, they audit the founder behind the company. A practical playbook for executive positioning.",
    featured: false,
    publishedAt: "2026-11-04T09:00:00Z",
    readTime: 5,
    author: {
      name: "Kartik Sagar",
      role: "Founding Member & CBO",
      localPhoto: "/images/team/kartik-sagar.jpg",
      bio: "Kartik drives growth fulfilment, commercial operations, and scalable execution systems at WestMount Solutions.",
    },
    categories: [
      { title: "Personal Branding", slug: "personal-branding" },
      { title: "B2B Growth", slug: "b2b-growth" },
    ],
    isSample: true,
    body: [
      {
        _type: "block",
        _key: "p1",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "ps1",
            text: "In crowded B2B categories, product feature parity arrives faster than ever. What buyers cannot easily replicate is conviction in the leadership team executing the roadmap. Strategic founder positioning shortens sales cycles long before your team enters the room.",
          },
        ],
      },
      {
        _type: "block",
        _key: "p2",
        style: "h2",
        children: [
          {
            _type: "span",
            _key: "ps2",
            text: "Signal Over Volume",
          },
        ],
      },
      {
        _type: "block",
        _key: "p3",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "ps3",
            text: "Effective personal branding is not daily motivational posting. It is consistent, structured commentary anchored in operational proof points, client diagnostics, and clear category theses that resonate with decision-makers.",
          },
        ],
      },
    ],
  },
  {
    _id: "sample-performance-creative-architecture",
    title: "Designing High-Trust Landing Systems for Paid Acquisition",
    slug: "designing-high-trust-landing-systems-for-paid-acquisition",
    excerpt:
      "Why rising ad CPMs are rarely an ad-platform problem — and how conversion-engineered web architecture protects unit economics.",
    featured: false,
    publishedAt: "2026-10-21T09:00:00Z",
    readTime: 7,
    author: {
      name: "Kartik Sagar",
      role: "Founding Member & CBO",
      localPhoto: "/images/team/kartik-sagar.jpg",
    },
    categories: [
      { title: "Performance Marketing", slug: "performance-marketing" },
      { title: "Web Systems", slug: "web-systems" },
    ],
    isSample: true,
    body: [
      {
        _type: "block",
        _key: "w1",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "ws1",
            text: "Media algorithms optimize for what happens after the click. When paid campaigns drive qualified buyers into slow, generic pages disconnected from the ad promise, acquisition costs climb regardless of bid strategy.",
          },
        ],
      },
      {
        _type: "block",
        _key: "w2",
        style: "h2",
        children: [
          {
            _type: "span",
            _key: "ws2",
            text: "Message-Match, Speed, and Proof Density",
          },
        ],
      },
      {
        _type: "block",
        _key: "w3",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "ws3",
            text: "Pairing precision-led media buying with sub-second Next.js landing pages, clear qualification framing, and friction-free Calendly routing consistently lowers cost per qualified discovery call.",
          },
        ],
      },
    ],
  },
  {
    _id: "sample-lifecycle-email-systems",
    title: "Owned Distribution: Turning Inbound Interest Into Retained Pipeline",
    slug: "owned-distribution-turning-inbound-interest-into-pipeline",
    excerpt:
      "Lifecycle email architecture is the quiet multiplier behind predictable B2B revenue — from deliverability foundations to segmented executive nurture.",
    featured: false,
    publishedAt: "2026-10-08T09:00:00Z",
    readTime: 4,
    author: {
      name: "Kartik Sagar",
      role: "Founding Member & CBO",
      localPhoto: "/images/team/kartik-sagar.jpg",
    },
    categories: [
      { title: "Email & Lifecycle", slug: "email-lifecycle" },
    ],
    isSample: true,
    body: [
      {
        _type: "block",
        _key: "e1",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "es1",
            text: "Most prospects who explore your website today are not ready to sign a retainer tomorrow. Without an automated, high-signal lifecycle system, high-intent attention leaks out of the funnel.",
          },
        ],
      },
    ],
  },
];

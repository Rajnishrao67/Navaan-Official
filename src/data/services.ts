export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  overview: string;
  idealFor: string;
  process: ServiceProcessStep[];
  deliverables: string[];
  outcomes: string[];
}

export const services: ServiceItem[] = [
  {
    slug: "personal-branding",
    index: "01",
    title: "Personal Branding",
    shortTitle: "Personal Branding",
    tagline: "Founder credibility through strategic positioning",
    summary:
      "Transform executive expertise into an authoritative market voice that opens enterprise conversations and builds enduring founder trust.",
    overview:
      "Modern buyers evaluate leadership before they evaluate software or proposals. We architect a disciplined personal positioning system for founders and managing partners — uniting narrative clarity, flagship editorial publishing, and executive visibility across LinkedIn and tier-one industry channels.",
    idealFor:
      "Founders, CEOs, and consulting partners seeking inbound deal flow, speaking authority, and category leadership.",
    process: [
      {
        step: "01",
        title: "Executive Narrative Audit",
        description:
          "Deep-dive positioning interviews to distill your point of view, commercial proof points, and distinctive market thesis.",
      },
      {
        step: "02",
        title: "Authority Architecture",
        description:
          "Profile refinement, visual cohesion, and content pillars mapped directly to the decisions your buyers make.",
      },
      {
        step: "03",
        title: "Editorial Production System",
        description:
          "Weekly ghostwritten thought leadership, executive briefs, and visual assets crafted in your authentic voice.",
      },
      {
        step: "04",
        title: "Signal Amplification",
        description:
          "Audience engagement cadence, DM-to-discovery routing, and monthly attribution tied to qualified pipeline.",
      },
    ],
    deliverables: [
      "Founder Positioning & Narrative Playbook",
      "LinkedIn & Executive Profile Overhaul",
      "Monthly Ghostwritten Editorial Calendar",
      "High-Signal Carousel & Visual Templates",
      "Executive Outreach & Engagement Framework",
      "Monthly Reach & Inbound Pipeline Reporting",
    ],
    outcomes: [
      "Consistent executive presence without daily founder time drain",
      "Warmer enterprise introductions and shorter sales cycles",
      "Compounding inbound demand from aligned decision-makers",
    ],
  },
  {
    slug: "social-media-management",
    index: "02",
    title: "Social Media Management",
    shortTitle: "Social Media",
    tagline: "Content systems for consistent visibility",
    summary:
      "Institutional-grade social channels built on repeatable creative engines, editorial discipline, and audience-growth telemetry.",
    overview:
      "Sporadic posting erodes brand equity. We replace ad-hoc updates with an end-to-end social publishing operation — combining brand-aligned creative direction, platform-native storytelling, and rigorous cadence across LinkedIn, Instagram, X, and YouTube.",
    idealFor:
      "Growth-stage companies and B2B/B2C brands requiring disciplined, high-taste brand presence at scale.",
    process: [
      {
        step: "01",
        title: "Channel & Audience Diagnostics",
        description:
          "Audit existing content equity, competitor whitespace, and platform mechanics to define where attention converts.",
      },
      {
        step: "02",
        title: "Content System Design",
        description:
          "Establish recurring formats, visual rules, and modular production workflows built for speed and consistency.",
      },
      {
        step: "03",
        title: "Full-Cycle Production",
        description:
          "Copywriting, art direction, motion graphics, and short-form video packaging delivered on a predictable monthly calendar.",
      },
      {
        step: "04",
        title: "Community & Cadence Optimization",
        description:
          "Active publishing, audience interaction management, and cohort analytics to sharpen reach and engagement.",
      },
    ],
    deliverables: [
      "Cross-Platform Content & Channel Strategy",
      "Monthly Editorial & Campaign Calendar",
      "Bespoke Visual & Motion Asset Production",
      "Short-Form Video Scripting & Packaging",
      "Community Moderation & Response Playbooks",
      "Monthly Channel Performance & Retention Review",
    ],
    outcomes: [
      "Unified brand voice across every public touchpoint",
      "Predictable publishing velocity with zero internal bottlenecks",
      "Measurable lift in organic brand search and qualified traffic",
    ],
  },
  {
    slug: "performance-marketing",
    index: "03",
    title: "Performance Marketing",
    shortTitle: "Performance Marketing",
    tagline: "Precision-led campaigns for measurable growth",
    summary:
      "Full-funnel paid media engineered around unit economics, creative iteration velocity, and transparent revenue attribution.",
    overview:
      "Paid growth fails when media buying is divorced from positioning and landing architecture. We run disciplined performance programs across Google, Meta, and LinkedIn — pairing structured experimentation, high-converting creative testing, and conversion telemetry to scale profitable customer growth.",
    idealFor:
      "Startups and established firms ready to scale qualified pipeline and revenue with clear CAC and ROAS discipline.",
    process: [
      {
        step: "01",
        title: "Unit Economics & Funnel Audit",
        description:
          "Benchmark current acquisition costs, conversion leaks, attribution tracking, and audience intent segments.",
      },
      {
        step: "02",
        title: "Media & Creative Blueprint",
        description:
          "Structure multi-channel campaign architecture with clear test hypotheses across hooks, formats, and offers.",
      },
      {
        step: "03",
        title: "Precision Launch & Creative Sprints",
        description:
          "Deploy high-intent search, paid social, and retargeting sequences paired with rapid creative refresh cycles.",
      },
      {
        step: "04",
        title: "Compounding Optimization",
        description:
          "Weekly bid, budget, and landing-page calibration focused strictly on qualified pipeline and net return.",
      },
    ],
    deliverables: [
      "Full-Funnel Media Plan & Channel Allocation",
      "Server-Side & CRM Conversion Tracking Setup",
      "Ad Creative Concepting, Copy & Production",
      "Google, Meta & LinkedIn Campaign Management",
      "Structured A/B Creative & Landing Experiments",
      "Executive Attribution & Efficiency Dashboards",
    ],
    outcomes: [
      "Lower wasted ad spend through disciplined creative testing",
      "Clear line of sight from media spend to qualified revenue",
      "Scalable acquisition channels ready for regional expansion",
    ],
  },
  {
    slug: "brand-design-creative-strategy",
    index: "04",
    title: "Brand Design & Creative Strategy",
    shortTitle: "Brand & Creative",
    tagline: "Strategic design for clarity, credibility and scale",
    summary:
      "Cohesive visual identities, verbal frameworks, and creative systems crafted to command premium pricing and instant recognition.",
    overview:
      "Design is commercial leverage. We build enduring brand systems grounded in market strategy — translating complex value propositions into sharp typography, disciplined colour architecture, bespoke graphic systems, and practical brand guidelines your team can deploy everywhere.",
    idealFor:
      "Ambitious startups, category challengers, and consulting firms elevating from founder-led to institutional presence.",
    process: [
      {
        step: "01",
        title: "Strategic Positioning Discovery",
        description:
          "Map category conventions, buyer perceptions, and strategic differentiation before drawing a single frame.",
      },
      {
        step: "02",
        title: "Creative Direction & Territory",
        description:
          "Explore curated aesthetic territories spanning typography, palette, grid discipline, and art direction.",
      },
      {
        step: "03",
        title: "Identity System Craft",
        description:
          "Build the complete mark, wordmark, typographic hierarchy, iconography, and digital application system.",
      },
      {
        step: "04",
        title: "Brand Book & Rollout Kit",
        description:
          "Deliver production-ready source files, pitch collateral, social templates, and comprehensive governance guidelines.",
      },
    ],
    deliverables: [
      "Brand Positioning & Verbal Identity Framework",
      "Primary Logo System, Marks & Wordmarks",
      "Typography, Colour & Layout Token System",
      "Executive Pitch Deck & Sales Collateral Kit",
      "Digital & Social Creative Component Library",
      "Comprehensive Brand Guidelines Documentation",
    ],
    outcomes: [
      "Immediate institutional credibility with enterprise buyers",
      "Faster campaign launches using modular brand templates",
      "Cohesive visual signature across product, web, and decks",
    ],
  },
  {
    slug: "enterprise-branding",
    index: "05",
    title: "Enterprise Branding",
    shortTitle: "Enterprise Branding",
    tagline: "Comprehensive branding for complex, large-scale organisations",
    summary:
      "Multi-market brand architecture, stakeholder alignment, and global governance built for multi-product and international enterprises.",
    overview:
      "As organizations expand across regions, business units, or acquisitions, brand fragmentation quietly erodes trust. We partner with executive leadership to unify brand architecture, harmonize sub-brands, and establish scalable design governance across global teams.",
    idealFor:
      "Multi-unit enterprises, cross-border consultancies, and scaling organizations consolidating complex brand portfolios.",
    process: [
      {
        step: "01",
        title: "Stakeholder & Portfolio Audit",
        description:
          "Evaluate existing brand assets, regional variations, product lines, and executive alignment across markets.",
      },
      {
        step: "02",
        title: "Brand Architecture Definition",
        description:
          "Structure master-brand, endorsed, or house-of-brands relationships with crystal-clear naming and hierarchy.",
      },
      {
        step: "03",
        title: "Global Design & Messaging System",
        description:
          "Engineer accessible, multi-language typographic, visual, and verbal systems built for enterprise scale.",
      },
      {
        step: "04",
        title: "Governance & Internal Enablement",
        description:
          "Equip regional marketing teams and external partners with living portals, asset libraries, and rollout playbooks.",
      },
    ],
    deliverables: [
      "Enterprise Brand Architecture Blueprint",
      "Executive Messaging & Narrative Matrix",
      "Multi-Market Design System & Accessibility Specs",
      "Sales, Partner & Internal Enablement Toolkits",
      "Digital Asset & Brand Governance Portal Spec",
      "Phased Global Rollout & Transition Roadmap",
    ],
    outcomes: [
      "Unified global perception across subsidiaries and regions",
      "Reduced design friction across distributed marketing teams",
      "Stronger enterprise buyer confidence during complex evaluations",
    ],
  },
  {
    slug: "website-creation-management",
    index: "06",
    title: "Website Creation & Management",
    shortTitle: "Web & Digital",
    tagline: "High-performance websites for impact and growth",
    summary:
      "Editorial-grade web architecture combining bespoke UI craft, technical SEO, sub-second speed, and ongoing conversion optimization.",
    overview:
      "Your website is your highest-leverage sales asset. We design, engineer, and manage modern web flagships on Next.js and headless architectures — uniting refined storytelling, disciplined UX, technical SEO foundations, and continuous iteration post-launch.",
    idealFor:
      "Founders and marketing leaders replacing dated brochure sites with high-converting, fast, maintainable web platforms.",
    process: [
      {
        step: "01",
        title: "Information & Conversion Architecture",
        description:
          "Map buyer journeys, page hierarchy, and messaging flows engineered to guide visitors toward action.",
      },
      {
        step: "02",
        title: "Bespoke Interface & Motion Design",
        description:
          "Craft responsive, accessibility-compliant layouts with intentional micro-interactions and zero template bloat.",
      },
      {
        step: "03",
        title: "Modern Full-Stack Engineering",
        description:
          "Build on clean TypeScript/Next.js foundations with structured metadata, schema markup, and Core Web Vitals rigor.",
      },
      {
        step: "04",
        title: "Managed Evolution & CRO",
        description:
          "Ongoing security updates, landing page sprints, speed monitoring, and conversion refinement after launch.",
      },
    ],
    deliverables: [
      "UX Wireframes, Sitemap & Copywriting Architecture",
      "Bespoke Responsive UI Design System",
      "Production Next.js / CMS Build & Deployment",
      "Technical SEO, OpenGraph & JSON-LD Schema",
      "Analytics, Funnel & Event Instrumentation",
      "Ongoing Hosting, Maintenance & CRO Sprints",
    ],
    outcomes: [
      "90+ Lighthouse performance and crisp mobile responsiveness",
      "Higher visitor-to-discovery-call conversion rates",
      "Dependable engineering stewardship without full-time overhead",
    ],
  },
  {
    slug: "email-marketing",
    index: "07",
    title: "Email Marketing",
    shortTitle: "Email & Lifecycle",
    tagline: "Performance-driven email and lifecycle systems",
    summary:
      "Segmented lifecycle flows, B2B outbound nurture, and executive newsletters engineered to convert attention into retained revenue.",
    overview:
      "Owned audience channels compound while paid media costs fluctuate. We build complete email and lifecycle architectures — covering deliverability infrastructure, behavioural automation, B2B nurture sequences, and editorial campaigns that retain and convert.",
    idealFor:
      "B2B firms, SaaS teams, and founder-led brands turning existing leads and subscribers into recurring pipeline.",
    process: [
      {
        step: "01",
        title: "Deliverability & List Audit",
        description:
          "Verify SPF/DKIM/DMARC authentication, list hygiene, segmentation gaps, and historical engagement benchmarks.",
      },
      {
        step: "02",
        title: "Lifecycle Journey Mapping",
        description:
          "Design trigger-based onboarding, lead-nurture, reactivation, and post-call follow-up sequences.",
      },
      {
        step: "03",
        title: "Copy, Design & Automation Build",
        description:
          "Author conversion-focused plain-text and modular HTML templates wired cleanly into your CRM or ESP.",
      },
      {
        step: "04",
        title: "Testing & Revenue Attribution",
        description:
          "Continuous subject-line, cadence, and offer experiments measured against pipeline influenced and net retention.",
      },
    ],
    deliverables: [
      "Domain Deliverability & Infrastructure Hardening",
      "Audience Segmentation & CRM Tagging Taxonomy",
      "Automated Onboarding & Nurture Sequences",
      "Executive Newsletter & Campaign Production",
      "Modular Responsive Email Component Kit",
      "Monthly Deliverability & Pipeline Attribution Report",
    ],
    outcomes: [
      "Primary-inbox placement and resilient sender reputation",
      "Automated pipeline progression between sales touchpoints",
      "Higher customer lifetime value from owned audiences",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}

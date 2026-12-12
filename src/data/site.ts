export interface TrustStat {
  kind: "text" | "counter";
  icon: "shield" | "users" | "globe" | "layers";
  title?: string;
  count?: number;
  suffix?: string;
  subtitle: string;
}

export const siteConfig = {
  name: "NAVAAN",
  legalDisplay: "Navaan",
  tagline: "Built to Scale. Designed to Execute.",
  description:
    "Navaan is a U.S.-registered, founder-focused growth, brand, and marketing firm helping startups and consulting businesses scale sustainably worldwide.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://navaan.co",
  phone: "+91 99719 73223",
  phoneHref: "tel:+919971973223",
  email: "hello@navaan.co",
  emailHref: "mailto:hello@navaan.co",
  calendlyUrl: "https://calendly.com/navaan-marketing/30min",
  socials: {
    linkedin: "https://www.linkedin.com/company/navaan/",
    instagram: "https://www.instagram.com/navaan.co/",
  },
  announcement: {
    highlight: "A U.S.-registered company",
    rest: "serving founders worldwide",
  },
  usRegistration: {
    badge: "Registered in the USA",
    footerLine: "Registered in the USA",
    // TODO: Replace placeholders with verified U.S. corporate filing details.
    entityName: "[ENTITY NAME]",
    state: "[STATE]",
    address: "[ADDRESS]",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Let's Connect", href: "/contact" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Accessibility Statement", href: "/accessibility-statement" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
  trustStats: [
    {
      kind: "text",
      icon: "shield",
      title: "Registered in the USA",
      subtitle: "Global-ready operations",
    },
    {
      kind: "counter",
      icon: "users",
      count: 100,
      suffix: "+",
      subtitle: "Clients every year",
    },
    {
      kind: "counter",
      icon: "globe",
      count: 50,
      suffix: "+",
      subtitle: "International partners",
    },
    {
      kind: "text",
      icon: "layers",
      title: "360°",
      subtitle: "Brand and growth systems",
    },
  ] satisfies TrustStat[],
} as const;

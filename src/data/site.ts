export interface TrustMetric {
  value: number;
  suffix: string;
  label: string;
  reviewNote?: string;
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
  announcement: {
    primary: "A U.S.-Registered Company",
    secondary: "Serving founders worldwide",
  },
  usRegistration: {
    badge: "REGISTERED IN THE USA",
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
    { label: "Let's Connect", href: "/contact" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Accessibility Statement", href: "/accessibility-statement" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
  trustMetrics: [
    {
      value: 100,
      suffix: "+",
      label: "Clients every year",
    },
    {
      value: 50,
      suffix: "+",
      label: "International Partners",
    },
    {
      // TODO(owner-review): Confirm whether "36 Qualified Experts" should remain as-is or be updated.
      value: 36,
      suffix: "",
      label: "Qualified Experts",
      reviewNote: "TODO: Owner review requested for 36 Qualified Experts figure",
    },
  ] satisfies TrustMetric[],
} as const;

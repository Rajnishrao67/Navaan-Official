export interface HeroFact {
  title: string;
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
    { label: "Contact", href: "/contact" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Accessibility Statement", href: "/accessibility-statement" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
  heroFacts: [
    {
      title: "U.S.-registered",
      subtitle: "Serving founders worldwide",
    },
    {
      title: "7 services",
      subtitle: "Delivered as one system",
    },
    {
      title: "One team",
      subtitle: "Accountable for the outcome",
    },
    {
      title: "30 minutes",
      subtitle: "To map your priorities",
    },
  ] satisfies HeroFact[],
} as const;

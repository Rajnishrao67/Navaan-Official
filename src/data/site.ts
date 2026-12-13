export interface HeroFact {
  title: string;
  subtitle: string;
}

export const siteConfig = {
  name: "WestMount Solutions",
  legalDisplay: "WestMount Solutions",
  tagline: "Built to Scale. Designed to Execute.",
  description:
    "WestMount Solutions is a U.S.-registered, founder-focused growth, brand, and marketing firm helping startups and consulting businesses scale sustainably worldwide.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://navaan.co",
  phone: "+91 99719 73223",
  phoneHref: "tel:+919971973223",
  email: "info@westmountsolutions.in",
  emailHref: "mailto:info@westmountsolutions.in",
  calendlyUrl: "https://calendly.com/navaan-marketing/30min",
  socials: {
    linkedin: "https://www.linkedin.com/company/navaan/",
    instagram: "https://www.instagram.com/navaan.co/",
  },
  usRegistration: {
    badge: "Registered in the USA",
    footerLine: "Registered in the USA",
    entityName: "WestMount Solutions",
    address: "K-27, Kalkaji New Delhi, 110019",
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

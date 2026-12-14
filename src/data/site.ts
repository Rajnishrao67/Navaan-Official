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
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://westmountsolutions.co",
  phone: "+91 93153 98995",
  phoneHref: "tel:+919315398995",
  email: "info@westmountsolutions.co",
  emailHref: "mailto:info@westmountsolutions.co",
  calendlyUrl: "#",
  socials: {
    linkedin: "https://www.linkedin.com/company/107816740/",
    instagram: "https://www.instagram.com/westmountsolutions.co/",
  },
  usRegistration: {
    badge: "Registered in the USA",
    footerLine: "Registered in the USA",
    entityName: "WestMount Solutions",
    address: "3578, Kamla Nagar, New Delhi, 110007",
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

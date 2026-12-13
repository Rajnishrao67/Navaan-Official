export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  region: string;
  isTodo: boolean;
}

/**
 * TODO: Replace placeholder testimonials with verified client quotes,
 * names, roles, and companies prior to production launch.
 */
export const testimonials: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "TODO: Replace with verified client quote. WestMount Solutions unified our founder positioning, enterprise web presence, and paid demand pipeline into a single cadence — elevating how institutional buyers perceive our firm.",
    author: "Managing Partner [Placeholder]",
    role: "B2B Advisory Practice",
    company: "North America",
    region: "United States",
    isTodo: true,
  },
  {
    id: "t-2",
    quote:
      "TODO: Replace with verified client quote. Their leadership brought rare operational discipline to brand and performance marketing. Every sprint tied directly to qualified pipeline rather than vanity metrics.",
    author: "Founder & CEO [Placeholder]",
    role: "Enterprise SaaS Platform",
    company: "United Kingdom",
    region: "Europe",
    isTodo: true,
  },
  {
    id: "t-3",
    quote:
      "TODO: Replace with verified client quote. From our visual identity overhaul to executive LinkedIn growth and lifecycle email systems, WestMount Solutions executed like an embedded senior team from week one.",
    author: "Co-Founder [Placeholder]",
    role: "Global Consulting Group",
    company: "UAE & India",
    region: "International",
    isTodo: true,
  },
];

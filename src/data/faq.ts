export interface FaqItem {
  question: string;
  answer: string;
  isTodo?: boolean;
}

export const homeFaqs: FaqItem[] = [
  {
    question: "What does WestMount Solutions do?",
    answer:
      "WestMount Solutions is a founder-focused growth firm, registered in the USA, helping startups and consulting businesses scale through growth marketing, founder personal branding, B2B outbound and lead generation, brand design and web, operated as one integrated system rather than separate vendor relationships.",
  },
  {
    question: "Who does WestMount Solutions typically work with?",
    answer:
      "Founders and leadership teams at startups, consulting businesses and growing companies that want brand, marketing and growth handled with structure and accountability.",
  },
  {
    question: "What makes WestMount Solutions different from a marketing agency?",
    answer:
      "We work as one integrated system with founder-level involvement, and tie every deliverable to a measurable outcome instead of a list of disconnected tasks.",
  },
  {
    question: "Can we engage WestMount Solutions for a single service?",
    answer:
      "Yes. You can start with one service and add others as your needs grow.",
  },
  {
    question: "Where is WestMount Solutions based?",
    answer:
      "WestMount Solutions is registered in the USA and serves founders worldwide, with an operations desk at 3578, Kamla Nagar, New Delhi, 110007.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a 30-minute discovery call. We cover your goals, current channels, budget range and timeline, then give you a candid assessment with no obligation.",
  },
];

export const contactFaqs: FaqItem[] = [
  {
    question: "What happens on the discovery call?",
    answer:
      "It is a focused 30-minute conversation covering your growth goals, current marketing channels, budget range, and timeline — delivering a candid assessment with zero obligation.",
  },
  {
    question: "How quickly will we receive a proposal?",
    answer:
      "TODO: Confirm exact proposal SLA (typically within 48–72 business hours following the discovery call once scope priorities are aligned).",
    isTodo: true,
  },
  {
    question: "How soon can an engagement begin after signing?",
    answer:
      "TODO: Confirm kickoff timeline (typically within 5–7 business days of agreement execution and onboarding intake).",
    isTodo: true,
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. Registered in the USA with operations at 3578, Kamla Nagar, New Delhi, 110007, WestMount Solutions actively serves founders across North America, Europe, the Middle East, and Asia-Pacific.",
  },
  {
    question: "Will you sign an NDA?",
    answer:
      "TODO: Confirm standard mutual NDA policy prior to discovery or deep-dive strategy review.",
    isTodo: true,
  },
  {
    question: "What if WestMount Solutions is not the right fit?",
    answer:
      "We believe in transparent counsel — if your current stage or channel needs fall outside our core capabilities, we will tell you directly on the discovery call.",
  },
];

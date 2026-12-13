export interface TeamMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  bio: string;
  highlights: string[];
  photoUrl: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "kunal-garg",
    name: "Kunal Garg",
    role: "Founder, Partner & CEO",
    initials: "KG",
    photoUrl: "/images/team/kunal-garg.jpg",
    bio: "From a Delhi business family to IHM Gwalior, Kunal leads with poise and precision. He handles operations, teams, and finances with calm confidence and keeps WestMount Solutions running smooth and sharp.",
    highlights: [
      "Strategy & Firm Governance",
      "Client Partnerships",
      "Operational Excellence",
    ],
  },
  {
    id: "kartik-sagar",
    name: "Kartik Sagar",
    role: "Founding Member & CBO",
    initials: "KS",
    photoUrl: "/images/team/kartik-sagar.jpg",
    bio: "Delhi-born and ops-led, Kartik is an execution wizard with experience at EY, Monster.in, MindBee India, and multiple operational directorships. He drives fulfilment with clarity, speed, and systems that scale.",
    highlights: [
      "Growth Fulfilment Systems",
      "Commercial Operations",
      "Cross-Market Execution",
    ],
  },
];

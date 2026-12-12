export interface TeamMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  bio: string;
  highlights: string[];
  /**
   * TODO: Add portrait image under /public/images/team/<id>.jpg
   * and set photoUrl when real photography is ready.
   */
  photoUrl?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "kunal-garg",
    name: "Kunal Garg",
    role: "Founder, Partner & CEO",
    initials: "KG",
    bio: "From a Delhi business family to IHM Gwalior, Kunal leads with poise and precision. He handles operations, teams, and finances with calm confidence and keeps Navaan running smooth and sharp.",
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
    bio: "Delhi-born and ops-led, Kartik is an execution wizard with experience at EY, Monster.in, MindBee India, and multiple operational directorships. He drives fulfilment with clarity, speed, and systems that scale.",
    highlights: [
      "Growth Fulfilment Systems",
      "Commercial Operations",
      "Cross-Market Execution",
    ],
  },
];

// data/team.ts
export interface TeamMember {
  id: number;
  name: string;
  designation: string;
  image: string; // path under /public, e.g. "/images/team/member-1.jpg"
  portfolio: string[]; // Add bullet points highlighting each team member's portfolio & experience
}

export const teamData: TeamMember[] = [
  {
    id: 1,
    name: "Prashant Nair",
    designation: "Senior Project Controller",
    image: "/images/team/member-1.jpg",
    portfolio: [
      "Ground-level developer & building authority coordination",
      "Site sequencing across Worli & Prabhadevi supertall residences",
      "Turnkey quality audits and weekly milestone tracking",
    ],
  },
  {
    id: 2,
    name: "Priya Sharma",
    designation: "Lead Quantity & Cost Auditor",
    image: "/images/team/member-2.jpg",
    portfolio: [
      "BOQ verification, comparative bid analysis & rate benchmarking",
      "Contractor bill audits and payment certificate sign-offs",
      "Monthly cashflow forecasting and variance alerts",
    ],
  },
  {
    id: 3,
    name: "Rohan Deshmukh",
    designation: "Site Execution & Quality Lead",
    image: "/images/team/member-3.jpg",
    portfolio: [
      "Civil, MEP & bespoke joinery workmanship inspection",
      "Material receipt verification and long-lead vendor expediting",
      "As-built documentation and final handover compilation",
    ],
  },
];
export interface ProcessPillar {
  id: string;
  title: string;
  description: string;
  points: string[];
}

export const advantagesData: ProcessPillar[] = [
  {
    id: "planning",
    title: "Systematic and Planned approach", //[cite: 1]
    description:
      "Establishing an actionable master roadmap before mobilization—aligning cashflow schedules, site sequencing, and long-lead material procurement so work never stalls.",
    points: [
      "Preparation of Budget",
      "Planning for Site Activities",
      "Ordering and Expediting long lead items",
    ],
  },
  {
    id: "risk",
    title: "Reducing Financial Risk", //[cite: 1]
    description:
      "Protecting clients from inflated contractor estimates, ambiguous specifications, and unverified billing through technical-commercial scrutiny and airtight contracts.",
    points: [
      "Techno Commercial Evaluation - Contractors",
      "Checking & Preparation of BOQ",
      "Making Comparison",
      "Making Contracts Terms & Conditions", //[cite: 1]
      "Negotiations with Contractors / Vendors",
      "Bills Audit",
    ],
  },
  {
    id: "finance",
    title: "Finance Management & improving Spend visibility", //[cite: 1]
    description:
      "Delivering real-time financial clarity across every trade and vendor with structured monthly budget reviews, disciplined payout tracking, and proactive overrun alerts.",
    points: [
      "Monthly Review of Budget with Client",
      "Making Payment Tracker",
      "Alerts on Budget Overruns", //[cite: 1]
    ],
  },
  {
    id: "stakeholders",
    title:
      "Coordination with important Stakeholders to optimize Time & Efforts of Client", //[cite: 1]
    description:
      "Acting as the client's single-point technical representative so design intent, tower permissions, and multi-vendor execution move in lockstep without client stress.",
    points: [
      "Client",
      "Architect",
      "Contractors", //[cite: 1]
      "Vendors",
      "Building Authorities",
    ],
  },
  {
    id: "site",
    title: "Site Management", //[cite: 1]
    description:
      "Rigorous on-ground engineering supervision that safeguards workmanship standards, enforces material accountability, and documents weekly site progress transparently.",
    points: [
      "Monitoring quality of work & Materials",
      "Development Progress Report",
      "Weekly Site Meeting", //[cite: 1]
      "Making minutes of Meeting",
      "Material Receipt Record",
    ],
  },
  {
    id: "handover",
    title: "Hand Over", //[cite: 1]
    description:
      "Closing every project with complete operational readiness—compiling verified vendor matrices, as-built drawings, and comprehensive warranty dossiers for effortless future upkeep.",
    points: [
      "Vendor Matrix",
      "Warranties File", //[cite: 1]
      "As Build Drawings",
    ],
  },
];
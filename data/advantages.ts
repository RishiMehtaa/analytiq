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
    description: "A structured and methodical approach to project management.",
    points: [
      "Preparation of Budget",
      "Planning for Site Activities",
      "Ordering and Expediting long lead items",
    ],
  },
   {
    id: "risk",
    title: "Reducing Financial Risk", //[cite: 1]
    description: "Protection against inflated estimates and contractor discrepancies.",
    points: [
      "Techno Commercial Evaluation - Contractors",
      "Checking & Preparation of BOQ",
      "Making Comparisons",
      "Making Contracts Terms & Conditions", //[cite: 1]
      "Negotiations with Contractors / Vendors",
      "Bills Audit"
    ],
  },
  {
    id: "stakeholders",
    title: "Coordination with important Stakeholders to optimize Time & Efforts of Client", //[cite: 1]
    description: "Ensuring smooth communication and collaboration among all parties involved in the project.",
    points: [
      "Client",
      "Vendors",
      "Architect",
      "Building Authorities",
      "Contractors" //[cite: 1]
    ],
  },
  {
    id: "site",
    title: "Site Management", //[cite: 1]
    description: "Rigorous physical supervision maintaining schedule and finish quality.",
    points: [
      "Monitoring quality of work & Materials",
      "Making minutes of Meeting",
      "Development Progress Report",
      "Material Receipt Record",
      "Weekly Site Meeting", //[cite: 1]
    ],
  },
 
  {
    id: "finance",
    title: "Finance Management & improving Spend visibility", //[cite: 1]
    description: "Contractual clarity and procedural rigor at every stage.",
    points: [
      "Monthly Review of Budget with Client",
      "Making Payment Tracker",
      "Alerts on Budget Overruns", //[cite: 1]
    ],
  },
  {
    id: "handover",
    title: "Hand Over", //[cite: 1]
    description: "Complete operational closure with structured documentation.",
    points: [
      "Vendor Matrix",
      "As Build Drawings",
      "Warranties File", //[cite: 1]
    ],
  },
];
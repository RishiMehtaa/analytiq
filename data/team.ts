// data/team.ts
export interface TeamMember {
  id: number;
  name: string;
  designation: string;
  image?: string; // path under /public, e.g. "/images/team/prashant.jpg". Optional: falls back to initials.
}

export const teamData: TeamMember[] = [
  // Example (replace with real entries):
//   { id: 1, name: "Full Name", designation: "Project Manager", image: "/images/team/prashant.jpg" }, // Has image
    { id: 2, name: "Another Name", designation: "Lead Developer" }, // No image, will show initials
    { id: 3, name: "Third Name", designation: "Designer" }, // No image, will show initials
    { id: 4, name: "Fourth Name", designation: "Marketing Specialist" }, // No image, will show initials
    { id: 5, name: "Fifth Name", designation: "Sales Associate" }, // No image, will show initials
];
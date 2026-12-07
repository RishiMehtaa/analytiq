export interface TeamMember {
  name: string;
  role: string;
  quote: string;
  bio: string;
  qualifications: string[];
  experienceStats: { label: string; value: string }[];
  image: string;
}

export const founderData: TeamMember = {
  name: "Tejas Mehta", //[cite: 1]
  role: "Founder",
  // Dummy founder quote — replace with Tejas Mehta's actual quote anytime
  quote:
    "True luxury in interior execution is never accidental — it is the quiet result of financial discipline, transparent governance, and relentless attention to every detail on site.",
  bio: "With over 25 years of extensive experience in luxury interiors, Tejas Mehta is a seasoned professional who brings unmatched expertise to the field. Apart from 200,000 Sft work done under AnalytIQ, he has also spent a decade in a corporate role at Kalpataru, where he successfully managed over 500,000 Sft of high-end interior projects. Tejas is highly skilled in managing contracts and procurement for luxury interiors, ensuring seamless execution and meticulous attention to detail. A process-driven and results-oriented leader, Tejas firmly believes that time and cost are paramount which defines success in luxury interiors, requiring constant focus throughout the project lifecycle. He is equally committed to maintaining transparency.", //[cite: 1]
  qualifications: [
    "Postgraduate degree from NICMAR, Pune", //[cite: 1]
    "BE Civil Engineering degree from BVCOE, Pune", //[cite: 1]
  ],
  experienceStats: [
    { label: "Years Experience", value: "25+" }, //[cite: 1]
    { label: "AnalytIQ Delivered", value: "200,000 Sft" }, //[cite: 1]
    { label: "Kalpataru Corporate Managed", value: "500,000 Sft" }, //[cite: 1]
  ],
  image: "/images/founder-tejas.png", //[cite: 1]
};
export interface AboutData {
  tagline: string;
  heroText: string;
  deliveredSqft: string;
  vision: string;
  mission: string;
  iconicTowers: string[];
}

export const aboutData: AboutData = {
  tagline: "Interior Project Management Consultant", //[cite: 1]
  heroText: "AnalytIQ is a dynamic team of skilled professionals with a proven track record in project management consultancy (PMC). Team has successfully delivered approx. 200,000 Sft of luxurious residential spaces, with India's leading architects in south Mumbai iconic towers.", //[cite: 1]
  deliveredSqft: "200,000 Sft", //[cite: 1]
  vision: "To mark the presence of professional Project Management in Luxurious & Large-scale Interior works Projects", //[cite: 1]
  mission: "To reduce Financial risk by improving efficiency and delivering cost effective results", //[cite: 1]
  iconicTowers: [
    "Oberoi 360",
    "Raheja Artesia",
    "Indiabulls Blu",
    "Samudra Mahal",
    "Four Seasons Apartment",
    "Bishop Gate",
    "Trump Tower",
    "Birla Centurion",
    "Indiabulls Sky Forest", //[cite: 1]
  ],
};
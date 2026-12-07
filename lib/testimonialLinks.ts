// lib/testimonialLinks.ts
// Manual mapping, verified against projects.ts by exact sqft + building match.
// null = no reliable match exists in the current data (see chat notes on #2 and #4).
export const testimonialToSrNo: Record<number, number | null> = {
  1: 6,   // Raheja Artesia — sqft differs (3300 vs 3500), same building, low-risk link
  2: null, // Indiabulls Blu, 5500 Sft, "Aniruddha Dange" — no matching row
  3: 11,  // Ahuja Tower — exact sqft match
  4: null, // Indiabulls Blu, 5000 Sft, "Proud Homeowner" — no matching row
  5: 9,   // Beaumonte — exact sqft match
  6: 23,  // Viraj Tower — exact sqft match (coords unconfirmed, see geo.ts)
  7: 26,  // Crystal, Malabar Hills — exact sqft match
};
// data/geo.ts
export interface GeoLocation {
  lat: number;
  lng: number;
  confidence: "confirmed" | "approximate" | "unconfirmed";
}

// Keyed by exact projectLocation string from data/projects.ts
export const locationGeo: Record<string, GeoLocation> = {
  "Oberoi 360, Worli": { lat: 19.0121123, lng: 72.8219347, confidence: "confirmed" },
  "Indiabulls Blu, Worli": { lat: 18.9973235, lng: 72.8205492, confidence: "confirmed" },
  "Woodland Pedder Road": { lat: 18.9655053, lng: 72.8080394, confidence: "approximate" },
  "Raheja Artesia, Worli": { lat: 19.0080619, lng: 72.8221556, confidence: "confirmed" },
  "Raheja Imperia, Worli": { lat: 19.0022137, lng: 72.8240375, confidence: "confirmed" },
  "Indiabulls Forest": { lat: 19.0079188, lng: 72.8329701, confidence: "confirmed" },
  "Beaumonte, Prabhadevi": { lat: 19.0112994, lng: 72.8272649, confidence: "confirmed" },
  "Samudra Mahal": { lat: 18.9885559, lng: 72.8121260, confidence: "confirmed" },
  "Ahuja Tower": { lat: 19.0118877, lng: 72.8255459, confidence: "confirmed" },
  "Poddar House": { lat: 18.9341516, lng: 72.8240605, confidence: "confirmed" },
  "Four Season Resi": { lat: 18.9942963, lng: 72.8203135, confidence: "confirmed" },
  "Lodha Park": { lat: 19.0060335, lng: 72.8292402, confidence: "confirmed" },
  "Birla Centurion, Worli": { lat: 19.0066766, lng: 72.8243989, confidence: "confirmed" },
  // "Alibaug" (srNo 17) — pending address from user
  "Thane": { lat: 19.2076256, lng: 72.9673152, confidence: "approximate" },
  "Madhu Estate, Worli": { lat: 19.0057023, lng: 72.8257916, confidence: "approximate" },
  "Bishop Gate": { lat: 18.9714769, lng: 72.8049380, confidence: "approximate" },
  "Viraj Tower": { lat: 0, lng: 0, confidence: "unconfirmed" }, // excluded from render, see note
  "Malabar Hills": { lat: 18.9548, lng: 72.7986, confidence: "approximate" },
  // "Farm House" (srNo 25) — pending address from user
  "Crystal, Malabar Hills": { lat: 18.9514372, lng: 72.8026163, confidence: "confirmed" },
  "Raheja Altimus": { lat: 19.0060940, lng: 72.8212096, confidence: "confirmed" },
  "Pedder Road": { lat: 18.9690, lng: 72.8070, confidence: "approximate" },
  // "Talwar House" (srNo 29) — pending address from user
  "Lodha Adrina": { lat: 19.0048518, lng: 72.8302390, confidence: "confirmed" },
  "Dhun Wellness": { lat: 18.9972338, lng: 72.8141588, confidence: "approximate" },
  "Signature Island, BKC": { lat: 19.0670236, lng: 72.8692671, confidence: "confirmed" },
  "Office Interior. Ascent": { lat: 19.0081333, lng: 72.8205086, confidence: "confirmed" },
  "Pentacle, Pedder Road": { lat: 18.9701981, lng: 72.8074700, confidence: "confirmed" },
};
// lib/groupProjectsByLocation.ts
import { projectsData, type Project } from "@data/projects";
import { locationGeo } from "@data/geo";

export interface MapPin {
  key: string;
  projectLocation: string;
  lat: number;
  lng: number;
  confidence: "confirmed" | "approximate" | "unconfirmed";
  projects: Project[];
}

// Spreads overlapping projects (same building) in a small circle around the
// true coordinate so pins don't stack exactly on top of each other.
function offset(lat: number, lng: number, index: number, total: number) {
  if (total <= 1) return { lat, lng };
  const radius = 0.0009; // ~100m at this latitude, enough to visually separate pins
  const angle = (2 * Math.PI * index) / total;
  return {
    lat: lat + radius * Math.sin(angle),
    lng: lng + radius * Math.cos(angle),
  };
}

export function getMapPins(): MapPin[] {
  const groups = new Map<string, Project[]>();

  for (const project of projectsData) {
    const existing = groups.get(project.projectLocation) ?? [];
    existing.push(project);
    groups.set(project.projectLocation, existing);
  }

  const pins: MapPin[] = [];

  groups.forEach((projects, location) => {
    const geo = locationGeo[location];
    if (!geo || geo.confidence === "unconfirmed") return; // skip Viraj Tower, pending addresses

    projects.forEach((project, i) => {
      const { lat, lng } = offset(geo.lat, geo.lng, i, projects.length);
      pins.push({
        key: `${project.srNo}`,
        projectLocation: location,
        lat,
        lng,
        confidence: geo.confidence,
        projects: [project],
      });
    });
  });

  return pins;
}
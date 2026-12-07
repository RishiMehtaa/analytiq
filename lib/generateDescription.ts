// lib/generateDescription.ts
import type { Project } from "@data/projects";

// Auto-generated, factual, template-based — no invented claims, built only from
// fields that already exist in projects.ts.
export function generateProjectDescription(project: Project): string {
  return `A ${project.area} residence at ${project.projectLocation}, designed in collaboration with ${project.designConsultant}.`;
}
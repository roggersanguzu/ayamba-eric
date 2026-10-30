import type { Project } from "./types";

// Contextual photographs accompany a story without claiming to document its specific event.
const context: Record<string, { src: string; alt: string }> = {
  Education: { src: "/images/jasper-school.webp", alt: "Jasper Primary School in Uganda" },
  Leadership: { src: "/images/journey/baobab-team.webp", alt: "Members of the Baobab community wearing green shirts" },
  Community: { src: "/images/journey/community-gathering.webp", alt: "Participants gathered in a leafy courtyard" },
  Service: { src: "/images/journey/baobab-community.webp", alt: "Baobab community members gathered outdoors" },
};
export function projectImagery(project: Project) {
  if (project.image) return { src: project.image, alt: project.title, contextual: false };
  return { ...(context[project.category] || context.Community), contextual: true };
}

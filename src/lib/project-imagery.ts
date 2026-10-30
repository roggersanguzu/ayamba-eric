import type { Project } from "./types";

type Photo = { src: string; alt: string; contextual: boolean };
const personal = (file: string, alt: string): Photo => ({ src: `/images/journey/${file}.webp`, alt, contextual: true });
const projectPhotos: Record<string, Photo> = {
  "jasper-primary-school": { src: "/images/jasper-school.webp", alt: "Eric and fellow founders at the Jasper Primary School launch in Uganda", contextual: false },
  "nyairongo-learning-centre": personal("community-gathering", "Eric with fellow participants in a garden courtyard"),
  "gender-equity": personal("award-celebration", "Eric receiving an award alongside a fellow recipient at USIU-Africa"),
  "africa-shine": personal("event-portrait", "Eric in a red jacket visiting an exhibition"),
  "jasper-digital-library": personal("baobab-team", "Eric with members of the Baobab learning community"),
  "teaching-community-service": personal("baobab-community", "Eric with fellow Baobab community members outdoors"),
  "jasper-boarding-initiative": personal("conference-conversation", "Eric with a fellow participant at a conference"),
  "scholars-council": personal("professional-milestone", "Eric being recognised at a USIU-Africa scholars event"),
  "baobab-ambassador": personal("conference-portrait", "Eric and a fellow event participant wearing conference lanyards"),
};
const titles: Record<string, string> = {
  "Jasper Primary School": "jasper-primary-school", "Nyairongo Learning Centre": "nyairongo-learning-centre",
  "Community Hubs for Education Equity": "gender-equity", "Africa Shine Education Initiative": "africa-shine",
  "Jasper Digital Library": "jasper-digital-library", "Teaching & Community Outreach": "teaching-community-service",
  "A Safe Place to Learn": "jasper-boarding-initiative", "Scholars' Council Representation": "scholars-council", "Baobab Community": "baobab-ambassador",
};
// Keep project photos distinct; wider-journey pictures are captioned rather than
// presented as documentary evidence of a particular initiative.
export const reservedSitePhotos = ["/images/journey/eric-exhibition.webp", "/images/journey/award-presentation.webp", "/images/journey/scholar-recognition.webp"];
const fallbacks = Object.values(projectPhotos);

export function projectImagery(project: Project, used = new Set<string>()): Photo | null {
  const curated = projectPhotos[project.id] || projectPhotos[titles[project.title]];
  const uploaded = project.image && !project.image.startsWith("/images/context/")
    ? { src: project.image, alt: project.title, contextual: false } : null;
  const candidates = [...(uploaded ? [uploaded] : []), ...(curated ? [curated] : []), ...fallbacks];
  const photo = candidates.find(candidate => !used.has(candidate.src));
  if (photo) used.add(photo.src);
  return photo || null;
}

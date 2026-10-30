import type { Project } from "./types";

type Photo = { src: string; alt: string; contextual: boolean };
const illustration = (file: string, alt: string): Photo => ({ src: `/images/context/${file}.webp`, alt, contextual: true });
const projectPhotos: Record<string, Photo> = {
  "jasper-primary-school": { src: "/images/jasper-school.webp", alt: "Jasper Primary School launch in Uganda", contextual: false },
  "nyairongo-learning-centre": illustration("books", "Bookshelves filled with reading resources"),
  "gender-equity": illustration("equity-discussion", "A mixed group collaborating around a shared table"),
  "africa-shine": illustration("classroom", "Books, pencils and alphabet blocks ready for learning"),
  "jasper-digital-library": illustration("digital-learning", "Learners using a laptop together"),
  "teaching-community-service": illustration("teaching", "A teacher guiding a classroom discussion"),
  "jasper-boarding-initiative": illustration("project-design", "Architectural plans being drawn for a future building"),
  "scholars-council": illustration("meeting", "Participants contributing to a meeting around a shared table"),
  "baobab-ambassador": { src: "/images/journey/baobab-team.webp", alt: "Members of the Baobab community in green shirts", contextual: false },
};
const titles: Record<string, string> = {
  "Jasper Primary School": "jasper-primary-school", "Nyairongo Learning Centre": "nyairongo-learning-centre",
  "Community Hubs for Education Equity": "gender-equity", "Africa Shine Education Initiative": "africa-shine",
  "Jasper Digital Library": "jasper-digital-library", "Teaching & Community Outreach": "teaching-community-service",
  "A Safe Place to Learn": "jasper-boarding-initiative", "Scholars' Council Representation": "scholars-council", "Baobab Community": "baobab-ambassador",
};
// These belong to other sections or the personal gallery, so projects must not reuse them.
export const reservedSitePhotos = [
  "community", "planning", "analysis", "study", "languages", "lecture", "library", "reading", "schoolbooks", "writing",
].map(name => `/images/context/${name}.webp`).concat([
  "award-celebration", "baobab-community", "event-portrait", "community-gathering", "conference-conversation", "conference-portrait", "award-presentation",
].map(name => `/images/journey/${name}.webp`));
const fallbacks = [illustration("collaboration", "People exchanging ideas in a library"), illustration("building", "A bright shared workspace")];

export function projectImagery(project: Project, used = new Set<string>()): Photo | null {
  const curated = projectPhotos[project.id] || projectPhotos[titles[project.title]];
  const candidates = [
    ...(project.image ? [{ src: project.image, alt: project.title, contextual: false }] : []),
    ...(curated ? [curated] : []), ...fallbacks,
  ];
  const photo = candidates.find(candidate => !used.has(candidate.src) && !reservedSitePhotos.includes(candidate.src));
  if (photo) used.add(photo.src);
  return photo || null;
}

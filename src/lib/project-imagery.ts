import type { Project } from "./types";
import { photoLibrary, type OwnedPhoto } from "./photo-library";

type Photo = OwnedPhoto & { contextual: boolean; photos: OwnedPhoto[]; context: string };
const projectContexts: Record<string, string> = {
  "jasper-primary-school": "project-jasper", "nyairongo-learning-centre": "project-learning",
  "gender-equity": "project-equity", "africa-shine": "project-africa-shine", "jasper-digital-library": "project-digital",
  "teaching-community-service": "project-teaching", "jasper-boarding-initiative": "project-boarding",
  "scholars-council": "project-council", "baobab-ambassador": "project-baobab",
};
const titles: Record<string, string> = {
  "Jasper Primary School": "jasper-primary-school", "Nyairongo Learning Centre": "nyairongo-learning-centre",
  "Community Hubs for Education Equity": "gender-equity", "Africa Shine Education Initiative": "africa-shine",
  "Jasper Digital Library": "jasper-digital-library", "Teaching & Community Outreach": "teaching-community-service",
  "A Safe Place to Learn": "jasper-boarding-initiative", "Scholars' Council Representation": "scholars-council", "Baobab Community": "baobab-ambassador",
};

const owners = new Map(Object.entries(photoLibrary).flatMap(([context, photos]) => photos.map(photo => [photo.src, context] as const)));
export const reservedSitePhotos = Object.entries(photoLibrary).filter(([context]) => !context.startsWith("project-")).flatMap(([, photos]) => photos.map(photo => photo.src));
const sparePhotos: OwnedPhoto[] = [
  { src: "/images/journey/professional-milestone.webp", sourceId: "1Tp50RVK4cBD259Eis3CYSjdYRui-jDqa", alt: "Eric receiving recognition at a USIU-Africa event", caption: "From Eric's personal photo collection." },
  { src: "/images/journey/scholar-recognition.webp", sourceId: "1YMmL7T6X4AftSdYXJpGedCiW9yE2O9j8", alt: "Eric with a fellow participant during an awards presentation", caption: "From Eric's personal photo collection." },
  { src: "/images/journey/conference-portrait.webp", sourceId: "1a7IV1YcER73VGF3Eo7THw64qZzygd15i", alt: "Eric alongside a fellow conference participant", caption: "From Eric's personal photo collection." },
];

export function projectImagery(project: Project, used = new Set<string>()): Photo | null {
  const context = projectContexts[project.id] || projectContexts[titles[project.title]] || `project-${project.id}`;
  const curated = photoLibrary[context] || [];
  const uploaded = project.image && !project.image.startsWith("/images/context/") && (!owners.has(project.image) || owners.get(project.image) === context)
    ? { src: project.image, sourceId: project.image, alt: project.title, caption: project.title } : null;
  const candidates = [...(uploaded ? [uploaded] : []), ...curated, ...sparePhotos];
  const photo = candidates.find(candidate => !used.has(candidate.src));
  if (!photo) return null;
  const photos = curated.some(item => item.src === photo.src) ? curated.filter(item => !used.has(item.src)) : [photo];
  photos.forEach(item => used.add(item.src));
  return { ...photo, photos, context, contextual: context !== "project-jasper" && photo !== uploaded };
}

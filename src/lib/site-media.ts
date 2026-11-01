import { photoLibrary, photoContextLabels } from "./photo-library";
import { organizations } from "./organizations";
import type { MediaAsset, MediaOverrides } from "./types";
export type MediaSlot = {
  key: string;
  group: string;
  label: string;
  purpose: string;
  default: MediaAsset;
};
const contexts: Record<string, { group: string; purpose: string }> = {
  hero: {
    group: "Home",
    purpose:
      "Eric's graduation and recognition photographs for the moving hero background.",
  },
  about: {
    group: "About",
    purpose: "Personal photographs that complement Eric's story.",
  },
  education: {
    group: "Education",
    purpose: "Graduation, academic milestones and learning.",
  },
  work: {
    group: "Experience",
    purpose:
      "An individual portrait of Eric alongside the professional introduction.",
  },
  skills: {
    group: "Skills",
    purpose: "Eric presenting, researching or putting knowledge into practice.",
  },
  certifications: {
    group: "Certifications",
    purpose: "Professional learning and certificate recognition.",
  },
  awards: {
    group: "Awards",
    purpose: "Eric's award ceremonies and academic recognition.",
  },
  conferences: {
    group: "Conferences",
    purpose:
      "Eric participating in gatherings, meetings and professional events.",
  },
  languages: {
    group: "Languages",
    purpose: "Eric's international and cultural connections.",
  },
  "journal-impact": {
    group: "Insights",
    purpose: "Photo accompanying the feature about rural education.",
  },
  "journal-launch": {
    group: "Insights",
    purpose: "Photo accompanying the Jasper launch story.",
  },
  contact: {
    group: "Contact",
    purpose: "A welcoming personal photograph beside the contact form.",
  },
  gallery: {
    group: "Photo journal",
    purpose:
      "Eric's community moments and gatherings. Captions appear in the gallery and viewer.",
  },
  "project-jasper": {
    group: "Jasper",
    purpose: "An actual photograph of Jasper Primary School or its launch.",
  },
};
export const mediaSlots: MediaSlot[] = [
  ...Object.entries(contexts).flatMap(([context, details]) =>
    (photoLibrary[context] || []).map((photo, index) => ({
      key: `photo.${context}.${index}`,
      group: details.group,
      label: `${photoContextLabels[context] || details.group} / Photo ${index + 1}`,
      purpose: details.purpose,
      default: { src: photo.src, alt: photo.alt, caption: photo.caption },
    })),
  ),
  ...organizations.map((organization) => ({
    key: `logo.${organization.id}`,
    group: "Organization logos",
    label: organization.name,
    purpose:
      organization.id === "jasper"
        ? "The official Jasper Primary School emblem supplied by Eric. Replace it here if the school updates its identity."
        : "Use the organization's official logo. The same logo updates everywhere it is shown.",
    default: {
      src: organization.logo
        ? organization.logo.startsWith("/")
          ? organization.logo
          : `/images/organizations/${organization.logo}`
        : "",
      alt: `${organization.name} logo`,
      caption: organization.name,
    },
  })),
  {
    key: "brand.avatar",
    group: "Brand & admin",
    label: "Loading and sign-in portrait",
    purpose:
      "Eric's portrait inside the loading spinner and on the administrator sign-in page.",
    default: {
      src: "/images/eric-head.webp",
      alt: "Eric Ayamba",
      caption: "Eric Ayamba",
    },
  },
];
export const mediaSlotKeys = new Set(mediaSlots.map((slot) => slot.key));
export function resolveMedia(
  overrides: MediaOverrides | undefined,
  key: string,
): MediaAsset {
  return (
    overrides?.[key] ||
    mediaSlots.find((slot) => slot.key === key)?.default || {
      src: "",
      alt: "",
      caption: "",
    }
  );
}
export function resolvePhotos(
  overrides: MediaOverrides | undefined,
  context: string,
) {
  return (photoLibrary[context] || []).map((photo, index) => ({
    ...photo,
    ...resolveMedia(overrides, `photo.${context}.${index}`),
  }));
}

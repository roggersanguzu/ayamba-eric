import { mediaSlotKeys } from "./site-media";
export function safeUrl(value: unknown, local = false): value is string {
  if (typeof value !== "string") return false;
  if (value === "") return true;
  if (local && value.startsWith("/") && !value.startsWith("//")) return true;
  try {
    const u = new URL(value);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}
function safeImage(value: unknown) {
  if (typeof value !== "string") return false;
  if (!value || (value.startsWith("/images/") && !value.includes("..")))
    return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "res.cloudinary.com";
  } catch {
    return false;
  }
}
export function validProject(value: unknown): string | null {
  if (!value || typeof value !== "object") return "Invalid initiative.";
  const p = value as Record<string, unknown>;
  for (const key of ["title", "summary", "description", "category"]) {
    if (
      typeof p[key] !== "string" ||
      !(p[key] as string).trim() ||
      (p[key] as string).length > 10000
    )
      return `A valid ${key} is required.`;
  }
  if (!safeUrl(p.url ?? "") || !safeImage(p.image ?? ""))
    return "Use a valid source URL and upload the image or use its Cloudinary URL.";
  if (
    !Array.isArray(p.technologies) ||
    p.technologies.some((t) => typeof t !== "string" || t.length > 200)
  )
    return "Context tags must be text.";
  return null;
}
export function validProfile(value: unknown): string | null {
  if (!value || typeof value !== "object") return "Invalid profile.";
  const p = value as Record<string, unknown>;
  if (p.profileImage !== undefined && !safeImage(p.profileImage))
    return "Upload a portrait or use its Cloudinary image URL.";
  for (const [key, v] of Object.entries(p)) {
    if (
      [
        "projects",
        "services",
        "education",
        "skills",
        "heroSections",
        "media",
      ].includes(key)
    )
      continue;
    if (typeof v !== "string" || v.length > 15000)
      return "Profile fields must be text.";
  }
  if (p.media !== undefined) {
    if (
      !p.media ||
      typeof p.media !== "object" ||
      Array.isArray(p.media) ||
      Object.keys(p.media).length > mediaSlotKeys.size
    )
      return "Invalid media library.";
    for (const [key, asset] of Object.entries(p.media)) {
      if (
        !mediaSlotKeys.has(key) ||
        !asset ||
        typeof asset !== "object" ||
        Array.isArray(asset)
      )
        return "Unknown image placement.";
      const image = asset as Record<string, unknown>;
      if (
        typeof image.src !== "string" ||
        !image.src ||
        image.src.length > 2000 ||
        !safeImage(image.src) ||
        typeof image.alt !== "string" ||
        !image.alt.trim() ||
        image.alt.length > 250 ||
        typeof image.caption !== "string" ||
        image.caption.length > 600 ||
        Object.keys(image).some(
          (field) => !["src", "alt", "caption", "position"].includes(field),
        )
      )
        return "Use an uploaded image, alternative text and a short caption for each placement.";
      if (
        image.position !== undefined &&
        ![
          "center",
          "top",
          "bottom",
          "left",
          "right",
          "50% 25%",
          "50% 8%",
        ].includes(String(image.position))
      )
        return "Choose a valid image focus.";
    }
  }
  if (
    p.heroSections !== undefined &&
    (!Array.isArray(p.heroSections) ||
      p.heroSections.length < 1 ||
      p.heroSections.length > 8 ||
      p.heroSections.some(
        (section) =>
          !section ||
          typeof section !== "object" ||
          typeof section.title !== "string" ||
          !section.title.trim() ||
          section.title.length > 120 ||
          typeof section.body !== "string" ||
          !section.body.trim() ||
          section.body.length > 10000,
      ))
  )
    return "Add 1–8 hero accordion sections with a title and biography text.";
  for (const key of [
    "linkedin",
    "x",
    "instagram",
    "facebook",
    "cvUrl",
    "profileImage",
  ]) {
    if (p[key] !== undefined && !safeUrl(p[key], true))
      return `Invalid ${key} URL.`;
  }
  if (
    p.education !== undefined &&
    (!Array.isArray(p.education) ||
      p.education.length > 30 ||
      p.education.some(
        (e) =>
          !e ||
          typeof e !== "object" ||
          ["qualification", "institution", "period"].some(
            (k) => typeof e[k] !== "string",
          ) ||
          Object.values(e).some(
            (v) => typeof v !== "string" || v.length > 5000,
          ),
      ))
  )
    return "Check the education entries.";
  if (
    p.skills !== undefined &&
    (!Array.isArray(p.skills) ||
      p.skills.some((s) => typeof s !== "string" || s.length > 200))
  )
    return "Areas of focus must be text.";
  return null;
}

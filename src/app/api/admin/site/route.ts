import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getAdminSiteData, saveSiteData } from "@/lib/site-data";
import { validProfile, validProject } from "@/lib/validation";
import { sameOrigin } from "@/lib/request-security";
import type { SiteData, Project } from "@/lib/types";
const editableFields: (keyof SiteData)[] = [
  "profileImage",
  "media",
  "instagram",
  "facebook",
  "name",
  "role",
  "eyebrow",
  "heroTitle",
  "heroAccent",
  "heroDescription",
  "heroSections",
  "about",
  "location",
  "availability",
  "email",
  "ugandaPhone",
  "kenyaPhone",
  "whatsapp",
  "linkedin",
  "x",
  "yearsExperience",
  "projectsDelivered",
  "sectorsServed",
  "skills",
  "cvUrl",
  "education",
];
function invalidate() {
  revalidateTag("portfolio", { expire: 0 });
  revalidatePath("/", "layout");
}
export async function GET() {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    return NextResponse.json(
      { data: await getAdminSiteData() },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to read portfolio content." },
      { status: 503 },
    );
  }
}
export async function PUT(request: Request) {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!sameOrigin(request))
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 },
    );
  const updates = await request.json().catch(() => null);
  const error = validProfile(updates);
  if (error) return NextResponse.json({ error }, { status: 400 });
  try {
    const current = await getAdminSiteData();
    const safeUpdates: Partial<SiteData> = {};
    for (const field of editableFields)
      if (updates[field] !== undefined)
        Object.assign(safeUpdates, { [field]: updates[field] });
    const saved = await saveSiteData({ ...current, ...safeUpdates });
    invalidate();
    return NextResponse.json({ data: saved });
  } catch {
    return NextResponse.json(
      { error: "Unable to save. Check the database connection and try again." },
      { status: 503 },
    );
  }
}
export async function POST(request: Request) {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!sameOrigin(request))
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 },
    );
  const project = await request.json().catch(() => null);
  const error = validProject(project);
  if (error) return NextResponse.json({ error }, { status: 400 });
  try {
    const current = await getAdminSiteData();
    const next: Project = {
      id: crypto.randomUUID(),
      title: project.title.trim(),
      summary: project.summary,
      description: project.description,
      category: project.category,
      url: project.url || "",
      image: project.image || "",
      technologies: project.technologies,
      featured: Boolean(project.featured),
      createdAt: new Date().toISOString(),
    };
    const saved = await saveSiteData({
      ...current,
      projects: [...current.projects, next],
    });
    invalidate();
    return NextResponse.json({ data: saved, project: next }, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to publish. Check the database connection and try again.",
      },
      { status: 503 },
    );
  }
}

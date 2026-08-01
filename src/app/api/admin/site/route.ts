import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getSiteData, saveSiteData } from "@/lib/site-data";
import type { Project, SiteData } from "@/lib/types";

const editableFields: (keyof SiteData)[] = [
  "name", "role", "eyebrow", "heroTitle", "heroAccent", "heroDescription", "about",
  "location", "availability", "email", "ugandaPhone", "kenyaPhone", "whatsapp", "linkedin",
  "x", "yearsExperience", "projectsDelivered", "sectorsServed", "skills", "cvUrl", "education",
];

export async function PUT(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const updates = (await request.json()) as Partial<SiteData>;
  const current = await getSiteData();
  const safeUpdates: Partial<SiteData> = {};

  for (const field of editableFields) {
    if (updates[field] !== undefined) {
      // TypeScript cannot preserve the keyed union assignment here.
      Object.assign(safeUpdates, { [field]: updates[field] });
    }
  }

  try {
    const saved = await saveSiteData({ ...current, ...safeUpdates });
    revalidatePath("/");
    return NextResponse.json({ data: saved });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to save." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const project = (await request.json()) as Project;
  const current = await getSiteData();

  if (!project.title?.trim() || !project.url?.trim() || !project.image?.trim()) {
    return NextResponse.json({ error: "Project title, live URL, and cover image are required." }, { status: 400 });
  }

  const nextProject: Project = {
    ...project,
    id: project.id || crypto.randomUUID(),
    title: project.title.trim(),
    technologies: project.technologies || [],
    createdAt: project.createdAt || new Date().toISOString(),
    priority: project.priority ?? 1100,
  };

  try {
    const saved = await saveSiteData({ ...current, projects: [nextProject, ...current.projects] });
    revalidatePath("/");
    return NextResponse.json({ data: saved, project: nextProject });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to save." }, { status: 500 });
  }
}

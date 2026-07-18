import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getSiteData, saveSiteData } from "@/lib/site-data";
import type { Project } from "@/lib/types";

type Context = { params: Promise<{ projectId: string }> };

export async function PUT(request: Request, context: Context) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { projectId } = await context.params;
  const updates = (await request.json()) as Partial<Project>;
  const current = await getSiteData();
  const index = current.projects.findIndex((project) => project.id === projectId);
  if (index < 0) return NextResponse.json({ error: "Project not found." }, { status: 404 });

  const nextProject = { ...current.projects[index], ...updates, id: projectId };
  if (!nextProject.title?.trim() || !nextProject.url?.trim() || !nextProject.image?.trim()) {
    return NextResponse.json({ error: "Project title, live URL, and cover image are required." }, { status: 400 });
  }
  current.projects[index] = nextProject;
  try {
    const saved = await saveSiteData(current);
    revalidatePath("/");
    return NextResponse.json({ data: saved, project: current.projects[index] });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to save." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: Context) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { projectId } = await context.params;
  const current = await getSiteData();
  const nextProjects = current.projects.filter((project) => project.id !== projectId);
  if (nextProjects.length === current.projects.length) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }

  try {
    const saved = await saveSiteData({ ...current, projects: nextProjects });
    revalidatePath("/");
    return NextResponse.json({ data: saved });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to delete." }, { status: 500 });
  }
}

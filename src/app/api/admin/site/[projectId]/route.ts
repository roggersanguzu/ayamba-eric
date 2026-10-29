import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getAdminSiteData, saveSiteData } from "@/lib/site-data";
import { validProject } from "@/lib/validation";
import { sameOrigin } from "@/lib/request-security";
type Context = { params: Promise<{ projectId: string }> };
function invalidate() {
  revalidateTag("portfolio", { expire: 0 });
  revalidatePath("/");
}
export async function PUT(request: Request, context: Context) {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!sameOrigin(request))
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 },
    );
  const updates = await request.json().catch(() => null);
  if (!updates || typeof updates !== "object")
    return NextResponse.json({ error: "Invalid initiative." }, { status: 400 });
  try {
    const { projectId } = await context.params;
    const current = await getAdminSiteData();
    const existing = current.projects.find((p) => p.id === projectId);
    if (!existing)
      return NextResponse.json(
        { error: "Initiative not found." },
        { status: 404 },
      );
    const next = { ...existing, ...updates, id: projectId };
    const error = validProject(next);
    if (error) return NextResponse.json({ error }, { status: 400 });
    const saved = await saveSiteData({
      ...current,
      projects: current.projects.map((p) => (p.id === projectId ? next : p)),
    });
    invalidate();
    return NextResponse.json({ data: saved, project: next });
  } catch {
    return NextResponse.json(
      {
        error: "Unable to update. Check the database connection and try again.",
      },
      { status: 503 },
    );
  }
}
export async function DELETE(request: Request, context: Context) {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!sameOrigin(request))
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 },
    );
  try {
    const { projectId } = await context.params;
    const current = await getAdminSiteData();
    if (!current.projects.some((p) => p.id === projectId))
      return NextResponse.json(
        { error: "Initiative not found." },
        { status: 404 },
      );
    const saved = await saveSiteData({
      ...current,
      projects: current.projects.filter((p) => p.id !== projectId),
    });
    invalidate();
    return NextResponse.json({ data: saved });
  } catch {
    return NextResponse.json(
      {
        error: "Unable to delete. Check the database connection and try again.",
      },
      { status: 503 },
    );
  }
}

import { unstable_cache } from "next/cache";
import { defaultSiteData } from "./defaults";
import { getDatabase } from "./db";
import type { SiteData } from "./types";
const DOCUMENT_ID = "eric-ayamba";
export async function getAdminSiteData(): Promise<SiteData> {
  const db = await getDatabase();
  if (!db) throw Error("MongoDB is not configured.");
  const document = await db
    .collection<SiteData & { _id: string }>("site")
    .findOne({ _id: DOCUMENT_ID });
  if (!document) return defaultSiteData;
  const { _id, ...data } = document;
  void _id;
  return { ...defaultSiteData, ...data };
}
async function read(): Promise<SiteData> {
  try {
    return await getAdminSiteData();
  } catch {
    return defaultSiteData;
  }
}
export const getSiteData = unstable_cache(read, ["eric-ayamba-site-v2"], {
  revalidate: 60,
  tags: ["portfolio"],
});
export async function saveSiteData(data: SiteData): Promise<SiteData> {
  const db = await getDatabase();
  if (!db) throw Error("MongoDB is not configured.");
  const nextData = { ...data, updatedAt: new Date().toISOString() };
  await db
    .collection<SiteData & { _id: string }>("site")
    .updateOne({ _id: DOCUMENT_ID }, { $set: nextData }, { upsert: true });
  return nextData;
}

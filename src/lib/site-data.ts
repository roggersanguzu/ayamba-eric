import { unstable_noStore as noStore } from "next/cache";
import { defaultSiteData } from "./defaults";
import { getDatabase } from "./db";
import type { SiteData } from "./types";

const DOCUMENT_ID = "primary";

export async function getSiteData(): Promise<SiteData> {
  noStore();
  const db = await getDatabase();
  if (!db) return defaultSiteData;

  const document = await db.collection<SiteData & { _id: string }>("site").findOne({ _id: DOCUMENT_ID });
  if (!document) return defaultSiteData;

  const { _id: _ignored, ...data } = document;
  void _ignored;
  return { ...defaultSiteData, ...data, education: data.education || defaultSiteData.education, cvUrl: data.cvUrl || defaultSiteData.cvUrl };
}

export async function saveSiteData(data: SiteData): Promise<SiteData> {
  const nextData = { ...data, updatedAt: new Date().toISOString() };
  const db = await getDatabase();
  if (!db) throw new Error("MongoDB is not configured. Add MONGODB_URI to your .env file.");

  await db.collection<SiteData & { _id: string }>("site").updateOne(
    { _id: DOCUMENT_ID },
    { $set: nextData },
    { upsert: true },
  );
  return nextData;
}

import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getDatabase } from "@/lib/db";
export async function GET() {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const db = await getDatabase();
    if (!db) throw Error();
    return NextResponse.json(
      {
        messages: await db
          .collection("messages")
          .find({})
          .sort({ createdAt: -1 })
          .limit(100)
          .toArray(),
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { error: "The database is unavailable. Check the connection settings." },
      { status: 503 },
    );
  }
}

import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/** Public deployment provenance; never include credentials or configuration. */
export async function GET() {
  return NextResponse.json(
    {
      revision: process.env.VERCEL_GIT_COMMIT_SHA || null,
      environment: process.env.VERCEL_ENV || "development",
    },
    { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
  );
}

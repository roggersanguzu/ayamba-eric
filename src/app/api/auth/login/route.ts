import { NextResponse } from "next/server";
import {
  credentialsAreValid,
  createSessionToken,
  SESSION_COOKIE,
  sessionCookieOptions,
} from "@/lib/auth";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { email?: string; password?: string };

  if (!credentialsAreValid(body.email || "", body.password || "")) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(
    SESSION_COOKIE,
    createSessionToken((body.email || "").trim().toLowerCase()),
    sessionCookieOptions,
  );
  return response;
}

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "roggers_portfolio_session";
const SESSION_DURATION = 60 * 60 * 8;

function secret() {
  return process.env.AUTH_SECRET || "development-only-change-me";
}

function safeEqual(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

function signature(value: string) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

export function credentialsAreValid(email: string, password: string) {
  const adminEmail = process.env.ADMIN_EMAIL || "";
  const adminPassword = process.env.ADMIN_PASSWORD || "";
  return Boolean(adminEmail && adminPassword) && safeEqual(email.trim().toLowerCase(), adminEmail.toLowerCase()) && safeEqual(password, adminPassword);
}

export function createSessionToken(email: string) {
  const body = Buffer.from(
    JSON.stringify({ email, expires: Math.floor(Date.now() / 1000) + SESSION_DURATION }),
  ).toString("base64url");
  return `${body}.${signature(body)}`;
}

export function verifySessionToken(token?: string) {
  if (!token) return false;
  const [body, providedSignature] = token.split(".");
  if (!body || !providedSignature || !safeEqual(signature(body), providedSignature)) return false;

  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString()) as {
      email: string;
      expires: number;
    };
    return payload.email === process.env.ADMIN_EMAIL && payload.expires > Date.now() / 1000;
  } catch {
    return false;
  }
}

export async function isAdmin() {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_DURATION,
};

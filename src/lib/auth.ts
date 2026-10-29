import {
  createHmac,
  timingSafeEqual,
  scryptSync,
  randomBytes,
} from "node:crypto";
import { cookies } from "next/headers";
import { getDatabase } from "./db";
export const SESSION_COOKIE = "eric_ayamba_session";
const SESSION_DURATION = 60 * 60 * 8;
function secret() {
  const value = process.env.AUTH_SECRET;
  if (!value || value.length < 32)
    throw Error("Configure AUTH_SECRET with at least 32 characters.");
  return value;
}
function safeEqual(a: string, b: string) {
  const x = Buffer.from(a),
    y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
function signature(value: string) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}
export function credentialsAreValid(email: string, password: string) {
  return (
    typeof email === "string" &&
    typeof password === "string" &&
    Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) &&
    safeEqual(
      email.trim().toLowerCase(),
      process.env.ADMIN_EMAIL!.trim().toLowerCase(),
    ) &&
    safeEqual(password, process.env.ADMIN_PASSWORD!)
  );
}
export async function syncAdminAccount() {
  const db = await getDatabase();
  if (!db) throw Error("MongoDB is not configured.");
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw Error("Admin credentials are not configured.");
  const users = db.collection("admins");
  const user = await users.findOne({ email });
  let matches = false;
  if (user?.salt && user?.passwordHash)
    matches = safeEqual(
      scryptSync(password, user.salt, 64).toString("hex"),
      user.passwordHash,
    );
  if (!matches) {
    const salt = randomBytes(16).toString("hex");
    await users.updateOne(
      { email },
      {
        $set: {
          email,
          salt,
          passwordHash: scryptSync(password, salt, 64).toString("hex"),
          role: "admin",
          updatedAt: new Date().toISOString(),
        },
      },
      { upsert: true },
    );
  }
}
export function createSessionToken(email: string) {
  const body = Buffer.from(
    JSON.stringify({
      email: email.trim().toLowerCase(),
      expires: Math.floor(Date.now() / 1000) + SESSION_DURATION,
    }),
  ).toString("base64url");
  return `${body}.${signature(body)}`;
}
export function verifySessionToken(token?: string) {
  if (!token) return false;
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return false;
    const [body, sig] = parts;
    if (!safeEqual(signature(body), sig)) return false;
    const payload = JSON.parse(Buffer.from(body, "base64url").toString());
    return (
      typeof payload.email === "string" &&
      payload.email === process.env.ADMIN_EMAIL?.trim().toLowerCase() &&
      typeof payload.expires === "number" &&
      payload.expires > Date.now() / 1000
    );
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

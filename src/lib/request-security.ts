const attempts = new Map<string, { count: number; reset: number }>();
export function rateLimited(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  if (attempts.size > 10000)
    for (const [k, v] of attempts) if (v.reset < now) attempts.delete(k);
  const entry = attempts.get(key);
  if (!entry || entry.reset < now) {
    attempts.set(key, { count: 1, reset: now + windowMs });
    return false;
  }
  entry.count++;
  return entry.count > limit;
}
export function clientKey(request: Request) {
  return (request.headers.get("x-forwarded-for") || "local")
    .split(",")[0]
    .trim();
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return (
    !origin ||
    origin === new URL(request.url).origin ||
    origin === process.env.NEXT_PUBLIC_SITE_URL
  );
}

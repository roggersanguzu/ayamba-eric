import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json({ error: "Cloudinary is not configured in .env." }, { status: 503 });
  }

  const incoming = await request.formData();
  const file = incoming.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Choose an image first." }, { status: 400 });
  const isPdf = file.type === "application/pdf";
  if ((!["image/jpeg","image/png","image/webp","image/avif"].includes(file.type) && !isPdf) || file.size > 8 * 1024 * 1024) {
    return NextResponse.json({ error: "Use an image or PDF smaller than 8 MB." }, { status: 400 });
  }

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const folder = isPdf ? "eric-ayamba-portfolio/documents" : "eric-ayamba-portfolio/projects";
  const signature = createHash("sha1").update(`folder=${folder}&timestamp=${timestamp}${apiSecret}`).digest("hex");
  const payload = new FormData();
  payload.set("file", file);
  payload.set("api_key", apiKey);
  payload.set("timestamp", timestamp);
  payload.set("folder", folder);
  payload.set("signature", signature);

  const cloudinaryResponse = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${isPdf ? "raw" : "image"}/upload`, {
    method: "POST",
    body: payload,
  });
  const result = (await cloudinaryResponse.json()) as { secure_url?: string; error?: { message?: string } };
  if (!cloudinaryResponse.ok || !result.secure_url) {
    return NextResponse.json({ error: result.error?.message || "Image upload failed." }, { status: 502 });
  }
  const portfolioTransform = "f_auto,q_auto:good,c_limit,w_1600";
  const normalizedUrl = isPdf ? result.secure_url : result.secure_url.replace("/upload/", `/upload/${portfolioTransform}/`);
  return NextResponse.json({ url: normalizedUrl });
}

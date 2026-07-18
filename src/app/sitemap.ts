import type { MetadataRoute } from "next";
import { defaultSiteData } from "@/lib/defaults";
import { serviceSlug } from "@/lib/service-details";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...defaultSiteData.services.map((service) => ({
      url: `${base}/services/${serviceSlug(service)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

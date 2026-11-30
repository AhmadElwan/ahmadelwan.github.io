import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/config";
import { lastModified } from "@/lib/lastmod";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, ...(lastModified ? { lastModified } : {}), changeFrequency: "monthly", priority: 1 },
  ];
}

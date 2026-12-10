import type { MetadataRoute } from "next";
import { broadcasters } from "@/data/broadcasters";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://sports4.life";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "hourly", priority: 1 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/dmca`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const broadcasterRoutes: MetadataRoute.Sitemap = broadcasters.map((b) => ({
    url: `${base}/broadcaster/${b.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...broadcasterRoutes];
}
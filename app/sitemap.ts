import type { MetadataRoute } from "next";
import { SITE_URL, caseStudies } from "../lib/content";

// Bump this when the content changes.
const lastModified = new Date("2026-12-25");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/resume`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...caseStudies.map((r) => ({
      url: `${SITE_URL}/work/${r.id}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}

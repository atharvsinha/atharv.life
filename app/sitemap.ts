import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/content";

// Bump this when the content changes.
const lastModified = new Date("2026-12-15");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/resume`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}

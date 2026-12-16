import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/seo";

// Required by `output: "export"`: the file is written once at build time.
export const dynamic = "force-static";

// Static sitemap: a fixed date keeps it prerendered at build time.
// Update lastModified when the content changes.
const lastModified = "2026-12-16";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${siteUrl}/en/`, it: `${siteUrl}/it/` };
  return [
    { url: `${siteUrl}/en/`, lastModified, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${siteUrl}/it/`, lastModified, changeFrequency: "monthly", priority: 1, alternates: { languages } },
  ];
}

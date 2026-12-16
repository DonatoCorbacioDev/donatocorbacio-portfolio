import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/seo";

// Required by `output: "export"`: the file is written once at build time.
export const dynamic = "force-static";

// Static sitemap: a fixed date keeps it prerendered at build time.
// Update lastModified when the content changes.
const lastModified = "2026-12-16";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${siteUrl}/en/`, it: `${siteUrl}/it/` };
  const bcm = { en: `${siteUrl}/en/bcm/`, it: `${siteUrl}/it/bcm/` };
  return [
    { url: `${siteUrl}/en/`, lastModified, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${siteUrl}/it/`, lastModified, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${siteUrl}/en/bcm/`, lastModified, changeFrequency: "monthly", priority: 0.8, alternates: { languages: bcm } },
    { url: `${siteUrl}/it/bcm/`, lastModified, changeFrequency: "monthly", priority: 0.8, alternates: { languages: bcm } },
  ];
}

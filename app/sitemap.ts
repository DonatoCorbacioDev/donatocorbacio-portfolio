import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/seo";
import { locales } from "@/lib/i18n";

// Required by `output: "export"`: the file is written once at build time.
export const dynamic = "force-static";

// Static sitemap: a fixed date keeps it prerendered at build time.
// Update lastModified when the content changes.
const lastModified = "2026-12-17";

const pages = [
  { path: "", changeFrequency: "monthly", priority: 1 },
  { path: "bcm/", changeFrequency: "monthly", priority: 0.8 },
  { path: "privacy/", changeFrequency: "yearly", priority: 0.2 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, changeFrequency, priority }) => {
    const languages = Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}/${path}`]));
    return locales.map((l) => ({ url: `${siteUrl}/${l}/${path}`, lastModified, changeFrequency, priority, alternates: { languages } }));
  });
}

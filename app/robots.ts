import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/seo";

// Required by `output: "export"`: the file is written once at build time.
export const dynamic = "force-static";

// Everyone may read the site, AI crawlers included: being cited by assistants
// such as ChatGPT, Claude or Perplexity is part of the goal (GEO).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}

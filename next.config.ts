import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static site: `next build` writes plain HTML/CSS/JS to `out/`, no server needed.
  output: "export",
  // `/en/` is written as `en/index.html`, which every static host serves without rewrite rules.
  trailingSlash: true,
  // The default image optimizer needs a server, so it is off for a static export.
  images: { unoptimized: true },
  // One 404 page for the whole site: the root layouts live under [lang] and
  // (root), so there is no single layout to build a normal not-found page from.
  experimental: { globalNotFound: true },
  // cacheComponents and partialPrefetching (enabled by create-next-app) are not
  // supported with `output: "export"`, so they are left out on purpose.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

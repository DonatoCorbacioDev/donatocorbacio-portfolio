import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static site: `next build` writes plain HTML/CSS/JS to `out/`, no server needed.
  output: "export",
  // `/en/` is written as `en/index.html`, which every static host serves without rewrite rules.
  trailingSlash: true,
  // The default image optimizer needs a server, so it is off for a static export.
  images: { unoptimized: true },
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

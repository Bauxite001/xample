import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is plain files in /out after a build, so any host can serve it.
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;

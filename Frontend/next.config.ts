import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentUpgrade: "security",
  },
  // TEMPORARY pre-launch gate: keep every HTML page out of search indexes
  // until the real domain is connected. X-Robots-Tag cannot be overridden
  // by page metadata (a layout robots tag could). Delete this whole block
  // at launch; robots.ts stays open so crawlers can see the removal.
  headers: async () => [
    {
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
    },
  ],
  images: {
    // Cloudflare Workers has no built-in Next image optimizer (that needs
    // the paid Images binding); serve originals so <Image> keeps working.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  cacheComponents: true,
  partialPrefetching: true,
  // No dev overlay badge over content (production never shows it anyway).
  devIndicators: false,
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

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();

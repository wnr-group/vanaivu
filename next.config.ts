import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve pictures straight from /public. Vercel's image optimizer returned 402 (plan limit), which broke every image.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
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

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Little Field Guide app links (/a/<id>): iOS reads apple-app-site-association (no file extension)
  // and wants it served as JSON.
  async headers() {
    return [
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
  // Plain static site. Cache Components stays off so /apps/[slug] can use
  // dynamicParams = false with an empty catalog.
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


import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  output: "export",
 devIndicators: false,
  trailingSlash: true,

  images: {
    unoptimized: true,
  },

  reactStrictMode: true,

  poweredByHeader: false,

  turbopack: {
    root: path.resolve(__dirname),

    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

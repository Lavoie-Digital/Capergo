import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Firebase App Hosting ne copie pas public/ dans le build standalone :
  // on force son inclusion pour que images et vidéos soient servies en prod.
  outputFileTracingIncludes: {
    "/*": ["./public/**/*"],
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

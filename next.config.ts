import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "true";
const basePath = githubPages ? "/dafen" : "";

const nextConfig: NextConfig = {
  output: githubPages ? "export" : "standalone",
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  ...(githubPages
    ? {
        basePath,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;

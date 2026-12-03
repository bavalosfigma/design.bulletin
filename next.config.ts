import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repositoryName = "design.bulletin";

const nextConfig: NextConfig = {
  output: "export",
  ...(isGitHubPages
    ? {
        basePath: `/${repositoryName}`,
        assetPrefix: `/${repositoryName}/`,
      }
    : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
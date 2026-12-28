import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain HTML/CSS/JS in ./out, so any static host can serve the site.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // This and agentUpgrade stop `next dev` from writing an AGENTS.md file into the project.
  agentRules: false,
  experimental: {
    globalNotFound: true,
    // Keeps memory use low enough to build on a laptop.
    cpus: 2,
    agentUpgrade: false,
  },
};

export default nextConfig;

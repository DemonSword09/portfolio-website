import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // for static export (required for GitHub Pages)
  basePath: "/portfolio-website", // adjust based on your repo name
  assetPrefix: "/portfolio-website/",
  images: {
    unoptimized: true, // disables Next.js image optimization (which doesn’t work on static hosting)
  },
  reactStrictMode: true,
};

export default nextConfig;

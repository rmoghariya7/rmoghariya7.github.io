import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/portfolio-new",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

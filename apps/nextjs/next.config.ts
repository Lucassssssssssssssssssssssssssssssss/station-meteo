import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ["192.168.1.88", "192.168.1.88:3000", "localhost", "localhost:3000"],
  transpilePackages: ["@repo/ui"],
  turbopack: {},
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: typeof __dirname !== "undefined" ? __dirname : import.meta.dirname,
  },
};

export default nextConfig;

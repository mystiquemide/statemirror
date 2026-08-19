import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root: this project is nested under /root/projects,
  // which contains an unrelated package-lock.json.
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: "standalone",
  allowedDevOrigins: [
    "*.asia-southeast1.run.app",
    "*.run.app",
    "*.googleusercontent.com",
    "ais-dev-zsiadcjzusbs42x5myzy5j-614456799966.asia-southeast1.run.app",
    "ais-pre-zsiadcjzusbs42x5myzy5j-614456799966.asia-southeast1.run.app",
    "localhost",
    "127.0.0.1",
  ],
};

export default nextConfig;

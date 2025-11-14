import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.kfcpakistan.com",
      },
    ],
  },
};


export default nextConfig;

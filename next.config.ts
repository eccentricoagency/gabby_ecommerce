import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.shopify.com" }],
  },
  allowedDevOrigins: [
    "sniff-transpire-unhealthy.ngrok-free.dev",
    "192.168.1.73",
    "192.168.1.*",
  ],
};

export default nextConfig;

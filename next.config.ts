import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: false,
  },
  reactStrictMode: true,
  allowedDevOrigins: [
    "preview-chat-f06f21fe-89f7-4d40-bcd3-854d448f0ea9.space-z.ai",
    ".space-z.ai",
  ],
};

export default nextConfig;

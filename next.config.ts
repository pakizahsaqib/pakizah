import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "syncport.vercel.app" },
      { protocol: "https", hostname: "errmate.vercel.app" },
      { protocol: "https", hostname: "my.wawcd.com" },
    ],
  },
};

export default nextConfig;

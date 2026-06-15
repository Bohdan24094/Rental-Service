import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  eslint: {
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      // Basic redirect
      {
        source: "/",
        destination: "/main",
        permanent: true,
      },

      // {
      //   source: "/about-us",
      //   destination: "/main",
      //   permanent: true,
      // },
    ];
  },
  reactStrictMode: false,
};

export default nextConfig;

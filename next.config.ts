import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  images: {
    unoptimized: true, // disables the Next.js Image Optimization API
  },
};

export default nextConfig;

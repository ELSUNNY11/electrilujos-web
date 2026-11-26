import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Solo WebP: AVIF falla en algunas versiones de Safari para iPhone
    formats: ["image/webp"],
  },
};

export default nextConfig;

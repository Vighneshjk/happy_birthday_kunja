import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  output: isProd ? 'export' : undefined,
  basePath: isProd ? '/for_my_kunja' : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

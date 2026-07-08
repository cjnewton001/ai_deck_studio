import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Webpack passthrough for production builds (used via --webpack flag)
  webpack: (config) => config,

  // Strict TypeScript
  typescript: {
    ignoreBuildErrors: false,
  },

  reactStrictMode: true,
};

export default nextConfig;

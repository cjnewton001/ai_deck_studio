import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Turbopack is the default in Next.js 16 dev mode.
  // root: explicit project root silences the "multiple lockfiles" warning
  // caused by a stray package-lock.json in C:\Users\USER\.
  turbopack: {
    root: 'C:\\Users\\USER\\OneDrive\\Desktop\\Faceless content automation\\ai-deck-studio',
  },

  // Webpack passthrough for production builds (used via --webpack flag)
  webpack: (config) => config,

  // Strict TypeScript
  typescript: {
    ignoreBuildErrors: false,
  },

  reactStrictMode: true,
};

export default nextConfig;

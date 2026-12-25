import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Dev only: without this, pages opened via the Network URL never hydrate, so no button works.
  allowedDevOrigins: ['192.168.*.*'],
  // Pin the root: a parent folder has its own package.json, which would be inferred otherwise.
  turbopack: { root: process.cwd() },
};

export default nextConfig;

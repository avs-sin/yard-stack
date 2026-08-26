import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: process.env.BASEPATH ?? '',
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'ts', 'tsx'],
  allowedDevOrigins: ['192.168.*.*']
};

export default nextConfig;

import path from 'node:path'

const projectRoot = process.cwd()

const nextConfig = {
  basePath: process.env.BASEPATH ?? '',
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'ts', 'tsx'],
  allowedDevOrigins: ['192.168.*.*', '127.0.0.1', 'localhost'],
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot
  }
}

export default nextConfig

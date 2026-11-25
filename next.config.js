/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['pdf-parse', 'sharp', 'pdfjs-dist', 'canvas', 'jszip', 'better-sqlite3', 'xlsx'],
  },
  api: {
    bodyParser: false,
  },
}

module.exports = nextConfig

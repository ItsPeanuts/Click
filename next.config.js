/** @type {import('next').NextConfig} */

// Old English tool slugs -> new Dutch slugs (301 redirects for SEO).
const TOOL_SLUG_REDIRECTS = {
  'merge-pdf': 'pdf-samenvoegen',
  'split-pdf': 'pdf-splitsen',
  'compress-pdf': 'pdf-comprimeren',
  'rotate-pdf': 'pdf-draaien',
  'remove-pages': 'pdf-paginas-verwijderen',
  'pdf-to-word': 'pdf-naar-word',
  'pdf-to-jpg': 'pdf-naar-jpg',
  'jpg-to-pdf': 'jpg-naar-pdf',
  'doc-to-pdf': 'word-naar-pdf',
  'page-numbers': 'pdf-paginanummers',
  'watermark-pdf': 'pdf-watermerk',
  'edit-pdf': 'pdf-bewerken',
  'summarize-pdf': 'pdf-samenvatten',
  'ocr-pdf': 'pdf-ocr',
  'ppt-to-pdf': 'powerpoint-naar-pdf',
  'protect-pdf': 'pdf-beveiligen',
  'unlock-pdf': 'pdf-ontgrendelen',
  'translate-pdf': 'pdf-vertalen',
  'pdf-to-excel': 'pdf-naar-excel',
  'chat-pdf': 'chat-met-pdf',
  'sign-pdf': 'pdf-ondertekenen',
}

const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['pdf-parse', 'sharp', 'pdfjs-dist', 'canvas', 'jszip', 'better-sqlite3', 'xlsx'],
  },
  api: {
    bodyParser: false,
  },
  async redirects() {
    return [
      // Old /en homepage -> NL homepage
      { source: '/en', destination: '/', permanent: true },
      // Old /en/tools/* -> Dutch tool URLs
      ...Object.entries(TOOL_SLUG_REDIRECTS).map(([en, nl]) => ({
        source: `/en/tools/${en}`,
        destination: `/tools/${nl}`,
        permanent: true,
      })),
      // Old English tool URLs -> Dutch (also catches /tools/watermark legacy)
      ...Object.entries(TOOL_SLUG_REDIRECTS).map(([en, nl]) => ({
        source: `/tools/${en}`,
        destination: `/tools/${nl}`,
        permanent: true,
      })),
      { source: '/tools/watermark', destination: '/tools/pdf-watermerk', permanent: true },
      // Catch-all for any other /en/* path -> NL homepage (must be last)
      { source: '/en/:path*', destination: '/', permanent: true },
    ]
  },
}

module.exports = nextConfig

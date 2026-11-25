import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/login', '/api/*', '/admin/*', '/organisatie'],
    },
    sitemap: 'https://vorzapdf.com/sitemap.xml',
  }
}

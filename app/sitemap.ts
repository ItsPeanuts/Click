import type { MetadataRoute } from 'next'
import { allToolSlugs } from '@/lib/tools-content'
import { allBlogSlugs } from '@/lib/blog'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://vorzapdf.com'
  const now = new Date()

  const toolPages: MetadataRoute.Sitemap = allToolSlugs.map((slug) => ({
    url: `${baseUrl}/tools/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const blogPages: MetadataRoute.Sitemap = allBlogSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    ...toolPages,
    ...[
      'zakelijk', 'voor-accountants', 'voor-scholen', 'voor-makelaars', 'voor-advocaten', 'voor-hr',
      'facturen-samenvoegen-pdf', 'pdf-verkleinen-voor-email', 'blog', 'proef',
      'verwerkersovereenkomst', 'gegevensverwerking',
    ].map((p) => ({
      url: `${baseUrl}/${p}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...blogPages,
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ]
}

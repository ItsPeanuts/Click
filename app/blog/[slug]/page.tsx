import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import JsonLd from '@/components/JsonLd'
import { getPost, allBlogSlugs } from '@/lib/blog'

export function generateStaticParams() {
  return allBlogSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata(
  { params }: { params: { slug: string } }
): Promise<Metadata> {
  const post = getPost(params.slug)
  if (!post) return {}
  return {
    title: `${post.title} | VorzaPDF`,
    description: post.description,
    alternates: { canonical: `https://vorzapdf.com/blog/${post.slug}` },
    openGraph: {
      title: `${post.title} | VorzaPDF`,
      description: post.description,
      url: `https://vorzapdf.com/blog/${post.slug}`,
      type: 'article',
    },
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)
  if (!post) notFound()

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: 'VorzaPDF' },
    publisher: { '@type': 'Organization', name: 'VorzaPDF', url: 'https://vorzapdf.com' },
    mainEntityOfPage: `https://vorzapdf.com/blog/${post.slug}`,
  }

  return (
    <div className="min-h-screen py-16 px-4 max-w-3xl mx-auto">
      <JsonLd data={[articleSchema]} />
      <Link href="/blog" className="text-sm text-teal-700 hover:underline">&larr; Alle handleidingen</Link>
      <h1 className="text-3xl md:text-4xl font-bold mt-4 mb-3">{post.title}</h1>
      <p className="text-lg text-gray-600 mb-8">{post.intro}</p>
      {post.sections.map((s, i) => (
        <section key={i} className="mb-6">
          <h2 className="text-xl font-semibold mb-2">{s.heading}</h2>
          <p className="text-gray-700 leading-relaxed">{s.body}</p>
        </section>
      ))}
      {post.cta && (
        <Link href={post.cta.href} className="inline-block bg-teal-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-teal-700 mt-4">
          {post.cta.label}
        </Link>
      )}
    </div>
  )
}

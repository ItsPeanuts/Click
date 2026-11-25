import type { Metadata } from 'next'
import Link from 'next/link'
import { blogPosts } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Blog en handleidingen over PDF | VorzaPDF',
  description:
    'Praktische handleidingen over werken met PDF\'s: samenvoegen, doorzoekbaar maken met OCR, veilig online bewerken en meer.',
  alternates: { canonical: 'https://vorzapdf.com/blog' },
}

export default function BlogIndex() {
  return (
    <div className="min-h-screen py-16 px-4 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Blog en handleidingen</h1>
      <p className="text-gray-600 mb-8">Praktische tips en uitleg over werken met PDF-bestanden.</p>
      <div className="space-y-4">
        {blogPosts.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="block border border-gray-200 rounded-xl p-5 hover:border-gray-300 hover:shadow-sm transition"
          >
            <h2 className="font-semibold text-lg text-gray-900">{p.title}</h2>
            <p className="text-gray-600 text-sm mt-1">{p.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

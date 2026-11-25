import Link from 'next/link'
import JsonLd from '@/components/JsonLd'

interface Props {
  title: string
  intro: string
  cta: { href: string; label: string }
  paragraphs: string[]
  steps: { title: string; body: string }[]
  faq: { q: string; a: string }[]
  canonical: string
}

// Lightweight landing page for a specific use case (long-tail SEO).
export default function UseCasePage({ title, intro, cta, paragraphs, steps, faq, canonical }: Props) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vorzapdf.com' },
      { '@type': 'ListItem', position: 2, name: title, item: canonical },
    ],
  }

  return (
    <div className="min-h-screen">
      <JsonLd data={[faqSchema, breadcrumbSchema]} />
      <section className="px-4 pt-16 pb-10 max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">{title}</h1>
        <p className="text-lg text-gray-600 mb-8">{intro}</p>
        <Link href={cta.href} className="inline-block bg-teal-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-teal-700">
          {cta.label}
        </Link>
      </section>

      <section className="px-4 py-10 max-w-3xl mx-auto space-y-4 text-gray-700 leading-relaxed">
        {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      </section>

      <section className="px-4 py-10 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Zo werkt het</h2>
          <ol className="space-y-4">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-4">
                <span className="shrink-0 w-7 h-7 rounded-full bg-teal-600 text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                <div>
                  <p className="font-semibold">{s.title}</p>
                  <p className="text-gray-600 text-sm">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 py-12 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Veelgestelde vragen</h2>
        <div className="space-y-3">
          {faq.map((f, i) => (
            <details key={i} className="group border border-gray-200 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center gap-4">
                {f.q}
                <span className="text-gray-400 text-xl leading-none group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-gray-600 mt-3 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-4 pb-16 text-center">
        <Link href={cta.href} className="inline-block bg-teal-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-teal-700">
          {cta.label}
        </Link>
      </section>
    </div>
  )
}

import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import { BUSINESS_TIERS } from '@/lib/pricing'

interface Props {
  eyebrow: string
  title: string
  intro: string
  useCases: { title: string; body: string }[]
  segment?: string
  extraContent?: { heading: string; body: string }[]
  faq?: { q: string; a: string }[]
  sectors?: { href: string; label: string }[]
}

// Shared layout for /zakelijk and the segment pages. Copy rules: no em-dashes,
// no invented statistics, no fake logos or testimonials.
export default function BusinessPage({ eyebrow, title, intro, useCases, segment, extraContent, faq, sectors }: Props) {
  const proefHref = segment ? `/proef?utm_segment=${segment}` : '/proef'
  const faqSchema = faq
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }
    : null

  return (
    <div className="min-h-screen">
      {faqSchema && <JsonLd data={[faqSchema]} />}
      {/* Hero */}
      <section className="px-4 pt-16 pb-12 max-w-4xl mx-auto text-center">
        <p className="text-teal-600 font-semibold mb-3">{eyebrow}</p>
        <h1 className="text-4xl font-bold mb-4">{title}</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">{intro}</p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link href={proefHref} className="bg-teal-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-teal-700">
            Start gratis teamproef
          </Link>
          <a href="#prijzen" className="border border-gray-300 font-semibold px-6 py-3 rounded-lg hover:bg-gray-50">
            Bekijk prijzen
          </a>
        </div>
        <p className="text-sm text-gray-500 mt-3">14 dagen gratis. Daarna loopt het automatisch door, tenzij je vóór het einde opzegt.</p>
      </section>

      {/* Use cases */}
      <section className="px-4 py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto grid sm:grid-cols-3 gap-6">
          {useCases.map((u) => (
            <div key={u.title}>
              <h3 className="font-semibold mb-2">{u.title}</h3>
              <p className="text-gray-600 text-sm">{u.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Extra sector content */}
      {extraContent && extraContent.length > 0 && (
        <section className="px-4 py-16 max-w-3xl mx-auto space-y-8">
          {extraContent.map((c) => (
            <div key={c.heading}>
              <h2 className="text-2xl font-bold mb-3">{c.heading}</h2>
              <p className="text-gray-700 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </section>
      )}

      {/* Pricing */}
      <section id="prijzen" className="px-4 py-16 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-2">Prijzen</h2>
        <p className="text-center text-gray-500 mb-10">Alle prijzen zijn exclusief btw. Jaarlijks betalen is 2 maanden gratis.</p>
        <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {BUSINESS_TIERS.map((t) => (
            <div key={t.id} className={`border rounded-2xl p-6 ${t.highlight ? 'border-teal-500 shadow-sm' : 'border-gray-200'}`}>
              <h3 className="font-semibold text-lg">{t.name}</h3>
              <div className="text-3xl font-bold mt-2">€{t.monthly}<span className="text-base font-normal text-gray-500"> /maand</span></div>
              <p className="text-sm text-gray-500 mb-4">of €{t.yearly} per jaar · tot {t.seats} gebruikers</p>
              <Link href={proefHref} className="block text-center bg-teal-600 text-white font-semibold py-2.5 rounded-lg hover:bg-teal-700">
                Start proef
              </Link>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-gray-500 mt-6">
          Meer dan 50 gebruikers? <a href="mailto:info@vorzaiq.com" className="text-teal-700 underline">Neem contact op</a> voor een prijs op maat.
        </p>
      </section>

      {/* AVG / privacy */}
      <section className="px-4 py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Privacy en AVG</h2>
          <div className="space-y-5">
            <AvgPoint title="Verwerkt in de EU">
              Je documenten worden verwerkt op servers in de EU (Helsinki, Finland). Bestanden worden in het werkgeheugen verwerkt en na afloop weggegooid; standaard bewaren we ze maximaal 24 uur.
            </AvgPoint>
            <AvgPoint title="Zelf de bewaartermijn kiezen">
              Een beheerder stelt per organisatie in of bestanden direct na verwerking, na 1 uur of na 24 uur verdwijnen.
            </AvgPoint>
            <AvgPoint title="AI met Zero Data Retention">
              De AI-functies gebruiken Anthropic (Claude). Alleen de tekst uit je document wordt verwerkt; de PDF zelf blijft in de EU. We werken met Zero Data Retention: je inhoud wordt niet bewaard en niet gebruikt om AI-modellen te trainen.
            </AvgPoint>
            <AvgPoint title="AI volledig uit te schakelen">
              Wil je geen enkele documentinhoud naar een externe AI-provider sturen? Een beheerder kan de AI-functies per organisatie uitschakelen. De 13 klassieke PDF-tools blijven dan gewoon werken.
            </AvgPoint>
          </div>
          <p className="text-center mt-8">
            <Link href="/verwerkersovereenkomst" className="text-teal-700 underline font-medium">
              Bekijk de verwerkersovereenkomst en subverwerkers
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      {faq && faq.length > 0 && (
        <section className="px-4 py-16 bg-gray-50">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">Veelgestelde vragen</h2>
            <div className="space-y-3">
              {faq.map((f, i) => (
                <details key={i} className="group bg-white border border-gray-200 rounded-xl p-4">
                  <summary className="font-semibold cursor-pointer list-none flex justify-between items-center gap-4">
                    {f.q}
                    <span className="text-gray-400 text-xl leading-none group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-gray-600 mt-3 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sector links */}
      {sectors && sectors.length > 0 && (
        <section className="px-4 py-12 max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-6">Voor jouw sector</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {sectors.map((s) => (
              <Link key={s.href} href={s.href} className="border border-gray-300 rounded-full px-4 py-2 text-sm font-medium hover:border-teal-500 hover:text-teal-700">
                {s.label}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Klaar om te starten?</h2>
        <Link href={proefHref} className="inline-block bg-teal-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-teal-700">
          Start je gratis teamproef
        </Link>
      </section>
    </div>
  )
}

function AvgPoint({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-gray-600 text-sm">{children}</p>
    </div>
  )
}

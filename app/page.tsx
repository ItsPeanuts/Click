import type { Metadata } from 'next'
import HomePageContent from '@/components/HomePageContent'
import JsonLd from '@/components/JsonLd'

export const metadata: Metadata = {
  title: 'PDF bewerken, samenvoegen en comprimeren met AI | VorzaPDF',
  description:
    'PDF samenvoegen, comprimeren, converteren en bewerken met AI. Snel, veilig en gratis. De beste PDF-tools voor Nederland.',
  alternates: {
    canonical: 'https://vorzapdf.com',
  },
}

export default function HomePage() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'VorzaPDF',
    url: 'https://vorzapdf.com',
    logo: 'https://vorzapdf.com/og-image.png',
    sameAs: ['https://vorzaiq.com'],
  }

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'VorzaPDF',
    url: 'https://vorzapdf.com',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'EUR',
      description: 'Gratis: 1 conversie per dag. Betaalde opties vanaf €1,20.',
    },
    description:
      'PDF samenvoegen, comprimeren, converteren en bewerken met AI. Snel, veilig en gratis.',
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      ['Zijn de PDF-tools gratis?', 'Ja, je kunt elke dag gratis een bestand verwerken. Voor onbeperkt gebruik is er een voordelig abonnement of een creditbundel.'],
      ['Worden mijn bestanden bewaard?', 'Nee. Bestanden worden na verwerking automatisch verwijderd (standaard binnen 24 uur) en op servers in de EU verwerkt.'],
      ['Wat kan de AI-editor?', 'Tekst vervangen, toevoegen of verwijderen, afbeeldingen plaatsen en documenten samenvatten, gewoon door te beschrijven wat je wilt in gewone taal.'],
      ['Heb ik een account nodig?', 'Nee, de tools werken zonder registratie. Een account is alleen nodig voor een betaald of zakelijk abonnement.'],
      ['Kan ik VorzaPDF zakelijk gebruiken?', 'Ja, er zijn team- en organisatie-abonnementen met facturatie op bedrijfsnaam, btw-verlegging en een AVG-verwerkersovereenkomst.'],
    ].map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }

  return (
    <>
      <JsonLd data={[organizationSchema, softwareSchema, faqSchema]} />
      <HomePageContent />
    </>
  )
}

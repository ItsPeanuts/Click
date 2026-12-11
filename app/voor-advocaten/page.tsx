import type { Metadata } from 'next'
import BusinessPage from '@/components/BusinessPage'

export const metadata: Metadata = {
  title: 'VorzaPDF voor advocaten en juristen',
  description:
    'PDF-tools voor advocaten: processtukken samenvoegen, documenten doorzoekbaar maken met OCR, samenvatten en beveiligen. Team-account, facturatie op bedrijfsnaam en AVG-proof.',
  alternates: { canonical: 'https://vorzapdf.com/voor-advocaten' },
}

export default function VoorAdvocaten() {
  return (
    <BusinessPage
      eyebrow="Voor advocaten en juristen"
      title="Grip op je processtukken"
      intro="Bundel processtukken, maak gescande dossiers doorzoekbaar en vat lange documenten samen. Werk samen met het kantoor onder één account, met strikte privacyafspraken voor cliëntdossiers."
      segment="juridisch"
      useCases={[
        { title: 'Processtukken bundelen', body: 'Voeg producties en bijlagen samen tot één dossier met paginanummers, of splits ze weer op.' },
        { title: 'Doorzoekbaar en samenvatten', body: 'Maak gescande stukken doorzoekbaar met OCR en vat lange documenten samen met AI.' },
        { title: 'Vertrouwelijk delen', body: 'Beveilig stukken met een wachtwoord. Kies zelf de bewaartermijn; verwerking blijft in de EU.' },
      ]}
    />
  )
}

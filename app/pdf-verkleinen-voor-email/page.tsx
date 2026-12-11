import type { Metadata } from 'next'
import UseCasePage from '@/components/UseCasePage'

export const metadata: Metadata = {
  title: 'PDF verkleinen voor e-mail | VorzaPDF',
  description:
    'PDF te groot voor e-mail? Verklein je PDF-bestand zodat het binnen de bijlagelimiet past, zonder zichtbaar kwaliteitsverlies. Gratis, veilig en zonder registratie.',
  alternates: { canonical: 'https://vorzapdf.com/pdf-verkleinen-voor-email' },
}

export default function PdfVerkleinenEmail() {
  return (
    <UseCasePage
      canonical="https://vorzapdf.com/pdf-verkleinen-voor-email"
      title="PDF verkleinen voor e-mail"
      intro="Is je PDF te groot om te mailen? Comprimeer het bestand zodat het binnen de bijlagelimiet van je mailprovider past."
      cta={{ href: '/tools/pdf-comprimeren', label: 'PDF verkleinen' }}
      paragraphs={[
        'De meeste mailproviders weigeren bijlagen groter dan 10 tot 25 MB. Vooral gescande documenten en presentaties met afbeeldingen lopen snel op. Met compressie krijg je het bestand terug binnen de limiet.',
        'VorzaPDF verkleint je PDF met behoud van leesbaarheid, zodat de ontvanger alles gewoon kan lezen. Ideaal voor offertes, rapporten en scans die je snel wilt versturen.',
        'Je bestanden worden veilig in de EU verwerkt en na afloop automatisch verwijderd. Geen registratie nodig.',
      ]}
      steps={[
        { title: 'Upload je PDF', body: 'Sleep de PDF die te groot is naar het uploadveld.' },
        { title: 'Automatisch comprimeren', body: 'VorzaPDF verkleint het bestand met behoud van kwaliteit.' },
        { title: 'Download en mail', body: 'Download de kleinere PDF en voeg hem toe aan je e-mail.' },
      ]}
      faq={[
        { q: 'Hoeveel kleiner wordt mijn PDF?', a: 'Dat hangt af van de inhoud; bij PDF\'s met afbeeldingen of scans is de winst meestal het grootst.' },
        { q: 'Blijft de PDF leesbaar?', a: 'Ja, de compressie is gericht op een kleiner bestand met behoud van leesbaarheid.' },
        { q: 'Worden mijn bestanden bewaard?', a: 'Nee, alle bestanden worden direct na verwerking automatisch verwijderd en in de EU verwerkt.' },
      ]}
    />
  )
}

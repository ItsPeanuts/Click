import type { Metadata } from 'next'
import UseCasePage from '@/components/UseCasePage'

export const metadata: Metadata = {
  title: 'Facturen samenvoegen tot één PDF | VorzaPDF',
  description:
    'Voeg losse facturen eenvoudig samen tot één PDF-bestand. Handig voor je boekhouding, declaraties en administratie. Gratis, veilig en zonder registratie.',
  alternates: { canonical: 'https://vorzapdf.com/facturen-samenvoegen-pdf' },
}

export default function FacturenSamenvoegen() {
  return (
    <UseCasePage
      canonical="https://vorzapdf.com/facturen-samenvoegen-pdf"
      title="Facturen samenvoegen tot één PDF"
      intro="Bundel al je losse facturen in één overzichtelijk PDF-bestand, klaar voor je boekhouder, declaratie of administratie."
      cta={{ href: '/tools/pdf-samenvoegen', label: 'Facturen samenvoegen' }}
      paragraphs={[
        'Aan het eind van de maand of het kwartaal heb je vaak tientallen losse facturen: PDF\'s uit je mailbox, downloads van leveranciers en bonnetjes. In plaats van ze los aan te leveren, voeg je ze samen tot één nette PDF.',
        'Dat scheelt je boekhouder tijd en voorkomt dat er iets zoekraakt. Je kunt de volgorde bepalen, pagina\'s verwijderen en er zelfs paginanummers in zetten.',
        'VorzaPDF verwerkt je bestanden veilig in de EU en verwijdert ze na afloop automatisch. Geen registratie nodig.',
      ]}
      steps={[
        { title: 'Upload je facturen', body: 'Sleep al je PDF-facturen tegelijk naar het uploadveld.' },
        { title: 'Zet in de juiste volgorde', body: 'Controleer de volgorde en voeg samen tot één PDF.' },
        { title: 'Download het bundelbestand', body: 'Download één PDF met al je facturen, klaar om te versturen.' },
      ]}
      faq={[
        { q: 'Hoeveel facturen kan ik samenvoegen?', a: 'Je kunt meerdere PDF-bestanden tegelijk samenvoegen, tot een totaal van 50 MB.' },
        { q: 'Blijft de kwaliteit behouden?', a: 'Ja, de facturen worden ongewijzigd samengevoegd; er gaat geen kwaliteit verloren.' },
        { q: 'Worden mijn facturen bewaard?', a: 'Nee, alle bestanden worden direct na verwerking automatisch verwijderd en in de EU verwerkt.' },
      ]}
    />
  )
}

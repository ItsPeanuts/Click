import type { Metadata } from 'next'
import BusinessPage from '@/components/BusinessPage'

export const metadata: Metadata = {
  title: 'VorzaPDF voor makelaars en vastgoed',
  description:
    'PDF-tools voor makelaars: koopovereenkomsten samenvoegen, brochures naar PDF, documenten ondertekenen en samenvatten. Team-account, facturatie op bedrijfsnaam en AVG-proof.',
  alternates: { canonical: 'https://vorzapdf.com/voor-makelaars' },
}

export default function VoorMakelaars() {
  return (
    <BusinessPage
      eyebrow="Voor makelaars en vastgoed"
      title="Sneller door je vastgoeddossiers"
      intro="Van koopovereenkomsten tot brochures en taxatierapporten: verwerk je documenten met het hele kantoor onder één account. Met facturatie op bedrijfsnaam en duidelijke privacyafspraken voor klantgegevens."
      segment="makelaardij"
      useCases={[
        { title: 'Dossiers bundelen', body: 'Voeg koopakte, taxatie en bijlagen samen tot één nette PDF, of splits en verwijder pagina’s waar nodig.' },
        { title: 'Ondertekenen en beveiligen', body: 'Zet een handtekening op overeenkomsten en beveilig vertrouwelijke stukken met een wachtwoord.' },
        { title: 'Brochures en formulieren', body: 'Zet Word, PowerPoint en afbeeldingen om naar PDF, klaar om te delen met kopers.' },
      ]}
    />
  )
}

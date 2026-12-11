import type { Metadata } from 'next'
import BusinessPage from '@/components/BusinessPage'

export const metadata: Metadata = {
  title: 'VorzaPDF voor HR en personeelszaken',
  description:
    'PDF-tools voor HR: contracten samenvoegen en ondertekenen, loonstroken beveiligen, documenten samenvatten. Team-account, facturatie op bedrijfsnaam en AVG-proof.',
  alternates: { canonical: 'https://vorzapdf.com/voor-hr' },
}

export default function VoorHr() {
  return (
    <BusinessPage
      eyebrow="Voor HR en personeelszaken"
      title="Personeelsdossiers zonder gedoe"
      intro="Van arbeidscontracten tot loonstroken en beoordelingen: verwerk personeelsdocumenten veilig met het hele HR-team onder één account, met facturatie op bedrijfsnaam en AVG-afspraken."
      segment="hr"
      useCases={[
        { title: 'Contracten en ondertekenen', body: 'Zet arbeidscontracten klaar als PDF en laat ze ondertekenen, zonder printen en scannen.' },
        { title: 'Loonstroken beveiligen', body: 'Beveilig gevoelige documenten met een wachtwoord voordat je ze verstuurt.' },
        { title: 'Dossiers op orde', body: 'Voeg documenten samen tot één dossier en vat lange stukken samen met AI.' },
      ]}
    />
  )
}

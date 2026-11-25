import type { Metadata } from 'next'
import BusinessPage from '@/components/BusinessPage'

export const metadata: Metadata = {
  title: 'VorzaPDF voor organisaties: PDF-tools voor je hele team',
  description:
    'Zakelijke PDF-tools voor administratiekantoren, accountants, scholen, notarissen en zorgorganisaties. Team- en organisatie-accounts, facturatie op bedrijfsnaam, en AVG-proof.',
  alternates: { canonical: 'https://vorzapdf.com/zakelijk' },
}

export default function Zakelijk() {
  return (
    <BusinessPage
      eyebrow="Voor organisaties"
      title="PDF-tools voor je hele team"
      intro="Eén account voor je organisatie, met facturatie op bedrijfsnaam en afspraken over privacy. Nodig je collega's uit en werk samen aan documenten, zonder gedoe met losse accounts."
      useCases={[
        { title: 'Eén factuur', body: 'Betaal per organisatie met een factuur op bedrijfsnaam, inclusief btw-nummer en eventueel een inkoopordernummer.' },
        { title: 'Je hele team', body: 'De beheerder nodigt collega’s uit en beheert wie toegang heeft. Twee rollen: beheerder en lid.' },
        { title: 'AVG geregeld', body: 'Verwerking in de EU, een verwerkersovereenkomst en de keuze om AI-functies uit te schakelen.' },
      ]}
      sectors={[
        { href: '/voor-accountants', label: 'Voor accountants' },
        { href: '/voor-scholen', label: 'Voor scholen' },
        { href: '/voor-makelaars', label: 'Voor makelaars' },
        { href: '/voor-advocaten', label: 'Voor advocaten' },
        { href: '/voor-hr', label: 'Voor HR' },
      ]}
    />
  )
}

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Verwerkersovereenkomst | VorzaPDF',
  description:
    'De verwerkersovereenkomst van VorzaPDF met de lijst van subverwerkers, waar data wordt verwerkt en afspraken over privacy en AVG.',
  alternates: { canonical: 'https://vorzapdf.com/verwerkersovereenkomst' },
}

export default function VerwerkersovereenkomstLayout({ children }: { children: React.ReactNode }) {
  return children
}

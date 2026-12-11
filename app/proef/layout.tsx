import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Start je gratis teamproef | VorzaPDF',
  description:
    'Probeer VorzaPDF 14 dagen gratis met je hele team. Alle PDF-tools onbeperkt, facturatie op bedrijfsnaam en AVG-proof.',
  alternates: { canonical: 'https://vorzapdf.com/proef' },
}

export default function ProefLayout({ children }: { children: React.ReactNode }) {
  return children
}

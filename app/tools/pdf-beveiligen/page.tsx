import type { Metadata } from 'next'
import ToolUploaderWithOptions from '@/components/ToolUploaderWithOptions'
import ToolPageContent from '@/components/ToolPageContent'
import JsonLd from '@/components/JsonLd'
import { toolsContent } from '@/lib/tools-content'

const tool = toolsContent['protect-pdf']

export const metadata: Metadata = {
  title: tool.title,
  description: tool.description,
  alternates: { canonical: 'https://vorzapdf.com/tools/pdf-beveiligen' },
  openGraph: {
    title: tool.title,
    description: tool.description,
    url: 'https://vorzapdf.com/tools/pdf-beveiligen',
    images: [{ url: '/api/og?tool=protect-pdf', width: 1200, height: 630 }],
  },
}

export default function ProtectPdfPage() {
  const howToSchema = {
    '@context': 'https://schema.org', '@type': 'HowTo', name: tool.h1, description: tool.description,
    step: tool.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  }
  const faqSchema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: tool.faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vorzapdf.com' },
      { '@type': 'ListItem', position: 2, name: tool.nameNL, item: 'https://vorzapdf.com/tools/pdf-beveiligen' },
    ],
  }

  return (
    <>
      <JsonLd data={[howToSchema, faqSchema, breadcrumbSchema]} />
      <div className="min-h-screen py-16 px-4">
        <ToolUploaderWithOptions
          toolId="protect-pdf"
          title={tool.h1}
          description="Beveilig je PDF met een wachtwoord (256-bit versleuteling)."
          accept=".pdf,application/pdf"
          actionLabel="PDF beveiligen"
          outputLabel="Download beveiligde PDF"
          extraFields={[
            { name: 'password', label: 'Wachtwoord', type: 'text', placeholder: 'Kies een wachtwoord (min. 4 tekens)', required: true },
          ]}
        />
        <ToolPageContent content={tool} />
      </div>
    </>
  )
}

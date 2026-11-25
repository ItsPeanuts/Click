import type { Metadata } from 'next'
import ToolUploaderWithOptions from '@/components/ToolUploaderWithOptions'
import ToolPageContent from '@/components/ToolPageContent'
import JsonLd from '@/components/JsonLd'
import { toolsContent } from '@/lib/tools-content'

const tool = toolsContent['translate-pdf']

export const metadata: Metadata = {
  title: tool.title,
  description: tool.description,
  alternates: { canonical: 'https://vorzapdf.com/tools/translate-pdf' },
  openGraph: {
    title: tool.title,
    description: tool.description,
    url: 'https://vorzapdf.com/tools/translate-pdf',
    images: [{ url: '/api/og?tool=translate-pdf', width: 1200, height: 630 }],
  },
}

export default function TranslatePdfPage() {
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
      { '@type': 'ListItem', position: 2, name: tool.nameNL, item: 'https://vorzapdf.com/tools/translate-pdf' },
    ],
  }

  return (
    <>
      <JsonLd data={[howToSchema, faqSchema, breadcrumbSchema]} />
      <div className="min-h-screen py-16 px-4">
        <ToolUploaderWithOptions
          toolId="translate-pdf"
          title={tool.h1}
          description="Vertaal je PDF met AI naar een andere taal."
          accept=".pdf,application/pdf"
          actionLabel="Vertalen"
          outputLabel="Download vertaalde PDF"
          extraFields={[
            {
              name: 'target', label: 'Vertaal naar', type: 'select', defaultValue: 'en',
              options: [
                { value: 'en', label: 'Engels' },
                { value: 'nl', label: 'Nederlands' },
                { value: 'de', label: 'Duits' },
                { value: 'fr', label: 'Frans' },
                { value: 'es', label: 'Spaans' },
                { value: 'it', label: 'Italiaans' },
                { value: 'pt', label: 'Portugees' },
              ],
            },
          ]}
        />
        <ToolPageContent content={tool} />
      </div>
    </>
  )
}

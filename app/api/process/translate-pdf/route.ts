import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { guardProcessing } from '@/lib/processGuard'
import { orgAiDisabled } from '@/lib/session'
import { extractPdfText } from '@/lib/pdfRead'
import { textToPdf } from '@/lib/textPdf'

export const runtime = 'nodejs'
export const maxDuration = 120

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const LANGS: Record<string, string> = {
  en: 'English', nl: 'Dutch', de: 'German', fr: 'French',
  es: 'Spanish', it: 'Italian', pt: 'Portuguese',
}

export async function POST(req: NextRequest) {
  if (await orgAiDisabled(req)) {
    return NextResponse.json(
      { error: 'AI-functies zijn uitgeschakeld door de beheerder van je organisatie.' },
      { status: 403 }
    )
  }
  const guard = await guardProcessing(req)
  if (guard) return guard

  try {
    const formData = await req.formData()
    const file = formData.get('files') as File | null
    const target = ((formData.get('target') as string) || 'en').toLowerCase()
    const language = LANGS[target] || 'English'
    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })

    const data = await extractPdfText(new Uint8Array(await file.arrayBuffer()))
    const text = data.text?.trim()
    if (!text || text.length < 10) {
      return NextResponse.json({ error: 'Kon geen tekst uit de PDF halen om te vertalen.' }, { status: 400 })
    }
    const truncated = text.length > 12000 ? text.substring(0, 12000) : text

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: `Translate the following document into ${language}. Preserve the paragraph structure. Return only the translation, without any introduction or notes.\n\nDocument:\n${truncated}`,
        },
      ],
    })

    const translated = response.content[0].type === 'text' ? response.content[0].text : ''
    const pdfBytes = await textToPdf(translated)
    const originalName = file.name.replace(/\.pdf$/i, '')

    return new NextResponse(Buffer.from(pdfBytes), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${originalName}-${target}.pdf"`,
      },
    })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    if (
      msg.includes('credit') || msg.includes('billing') || msg.includes('insufficient') ||
      (err instanceof Anthropic.APIError && (err.status === 402 || err.status === 429)) ||
      err instanceof Anthropic.AuthenticationError
    ) {
      return NextResponse.json(
        { error: 'AI Vertalen is tijdelijk niet beschikbaar. Probeer het later opnieuw.' },
        { status: 503 }
      )
    }
    console.error('translate-pdf error:', err)
    return NextResponse.json({ error: 'Vertalen mislukt' }, { status: 500 })
  }
}

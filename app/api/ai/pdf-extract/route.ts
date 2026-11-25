import { NextRequest, NextResponse } from 'next/server'
import { guardProcessing } from '@/lib/processGuard'
import { orgAiDisabled } from '@/lib/session'
import { extractPdfText } from '@/lib/pdfRead'

export const runtime = 'nodejs'
export const maxDuration = 60

// Extract text from a PDF for the "chat with PDF" tool. Counts as one daily
// use (guarded); the follow-up chat messages are then free within the session.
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
    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })

    const data = await extractPdfText(new Uint8Array(await file.arrayBuffer()))
    const text = data.text?.trim()
    if (!text || text.length < 10) {
      return NextResponse.json({ error: 'Kon geen tekst uit de PDF halen.' }, { status: 400 })
    }
    return NextResponse.json({ text: text.slice(0, 20000), pages: data.numPages })
  } catch (err) {
    console.error('pdf-extract error:', err)
    return NextResponse.json({ error: 'Kon de PDF niet lezen' }, { status: 500 })
  }
}

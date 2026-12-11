import { NextRequest, NextResponse } from 'next/server'
import { flattenPdf } from '@/lib/flatten'

export const runtime = 'nodejs'
export const maxDuration = 120

// Flatten the (already edited) PDF so hidden text under white covers is gone.
// Part of the editor session, so not separately rate-limited.
export async function POST(req: NextRequest) {
  try {
    const { pdfBase64 } = (await req.json()) as { pdfBase64?: string }
    if (!pdfBase64) return NextResponse.json({ error: 'Geen PDF ontvangen' }, { status: 400 })

    const out = await flattenPdf(Buffer.from(pdfBase64, 'base64'))
    return NextResponse.json({ pdfBase64: out.toString('base64') })
  } catch (err: unknown) {
    console.error('flatten-pdf error:', err)
    const msg = err instanceof Error ? err.message : 'Definitief maken mislukt'
    const status = /pagina/i.test(msg) ? 400 : 500
    return NextResponse.json({ error: msg }, { status })
  }
}

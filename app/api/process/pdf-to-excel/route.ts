import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import * as XLSX from 'xlsx'
import { guardProcessing } from '@/lib/processGuard'
import { orgAiDisabled } from '@/lib/session'
import { extractPdfText } from '@/lib/pdfRead'

export const runtime = 'nodejs'
export const maxDuration = 120

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

function stripFences(s: string): string {
  return s.replace(/^```[a-z]*\n?/i, '').replace(/\n?```\s*$/i, '').trim()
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
    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })

    const data = await extractPdfText(new Uint8Array(await file.arrayBuffer()))
    const text = data.text?.trim()
    if (!text || text.length < 10) {
      return NextResponse.json({ error: 'Kon geen tekst uit de PDF halen.' }, { status: 400 })
    }
    const truncated = text.length > 12000 ? text.substring(0, 12000) : text

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: `Extract the tabular data from this document and return it as CSV (comma-separated, one row per line, with a header row; quote any field that contains a comma). If there are multiple tables, put them one after another with a blank line in between. If there is no table, return the key values as a two-column CSV. Return only the CSV, no explanation.\n\nDocument:\n${truncated}`,
        },
      ],
    })

    const csv = stripFences(response.content[0].type === 'text' ? response.content[0].text : '')
    if (!csv) return NextResponse.json({ error: 'Geen tabelgegevens gevonden.' }, { status: 400 })

    const wb = XLSX.read(csv, { type: 'string', raw: false })
    const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }) as Buffer
    const originalName = file.name.replace(/\.pdf$/i, '')

    return new NextResponse(new Uint8Array(buf), {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${originalName}.xlsx"`,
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
        { error: 'PDF naar Excel is tijdelijk niet beschikbaar. Probeer het later opnieuw.' },
        { status: 503 }
      )
    }
    console.error('pdf-to-excel error:', err)
    return NextResponse.json({ error: 'Omzetten naar Excel mislukt' }, { status: 500 })
  }
}

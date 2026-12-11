import { NextRequest, NextResponse } from 'next/server'
import { guardProcessing } from '@/lib/processGuard'
import { ocrPdf } from '@/lib/ocr'

export const runtime = 'nodejs'
export const maxDuration = 300

export async function POST(req: NextRequest) {
  const blocked = await guardProcessing(req)
  if (blocked) return blocked

  try {
    const formData = await req.formData()
    const file = formData.get('files') as File | null
    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })

    const buffer = Buffer.from(await file.arrayBuffer())
    const searchable = await ocrPdf(buffer)
    const originalName = file.name.replace(/\.pdf$/i, '')

    return new NextResponse(Buffer.from(searchable), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${originalName}-doorzoekbaar.pdf"`,
      },
    })
  } catch (err: unknown) {
    console.error('ocr-pdf error:', err)
    const msg = err instanceof Error ? err.message : 'OCR mislukt'
    // Page-limit and read errors are user-facing validation problems.
    const status = /pagina/i.test(msg) ? 400 : 500
    return NextResponse.json({ error: msg }, { status })
  }
}

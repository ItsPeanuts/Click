import { NextRequest, NextResponse } from 'next/server'
import { guardProcessing } from '@/lib/processGuard'
import { convertOfficeToPdf } from '@/lib/libreoffice'

export const runtime = 'nodejs'
export const maxDuration = 120

export async function POST(req: NextRequest) {
  const blocked = await guardProcessing(req)
  if (blocked) return blocked

  try {
    const formData = await req.formData()
    const file = formData.get('files') as File | null
    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })

    const ext = (file.name.split('.').pop() || '').toLowerCase()
    if (!['pptx', 'ppt', 'odp'].includes(ext)) {
      return NextResponse.json(
        { error: 'Upload een PowerPoint-bestand (.pptx, .ppt of .odp).' },
        { status: 400 }
      )
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const pdfBytes = await convertOfficeToPdf(buffer, ext)
    const originalName = file.name.replace(/\.(pptx?|odp)$/i, '')

    return new NextResponse(Buffer.from(pdfBytes), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${originalName}.pdf"`,
      },
    })
  } catch (err: unknown) {
    console.error('ppt-to-pdf error:', err)
    return NextResponse.json({ error: 'Converteren naar PDF mislukt' }, { status: 500 })
  }
}

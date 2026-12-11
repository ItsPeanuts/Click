import { NextRequest, NextResponse } from 'next/server'
import { guardProcessing } from '@/lib/processGuard'
import { PDFDocument } from 'pdf-lib'

export const runtime = 'nodejs'
export const maxDuration = 60

export async function POST(req: NextRequest) {
  const blocked = await guardProcessing(req)
  if (blocked) return blocked

  try {
    const formData = await req.formData()
    const file = formData.get('files') as File | null
    const signature = (formData.get('signature') as string) || ''
    const where = (formData.get('page') as string) || 'last'
    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    if (!signature.startsWith('data:image/png')) {
      return NextResponse.json({ error: 'Zet eerst een handtekening.' }, { status: 400 })
    }

    const pdf = await PDFDocument.load(Buffer.from(await file.arrayBuffer()), { ignoreEncryption: true })
    const pngBytes = Buffer.from(signature.replace(/^data:image\/png;base64,/, ''), 'base64')
    const png = await pdf.embedPng(pngBytes)

    const sigW = 150
    const sigH = (sigW * png.height) / png.width
    const margin = 40

    const pages = pdf.getPages()
    const targets =
      where === 'all' ? pages : where === 'first' ? [pages[0]] : [pages[pages.length - 1]]

    for (const p of targets) {
      const { width } = p.getSize()
      p.drawImage(png, { x: width - sigW - margin, y: margin, width: sigW, height: sigH })
    }

    const pdfBytes = await pdf.save()
    const originalName = file.name.replace(/\.pdf$/i, '')

    return new NextResponse(Buffer.from(pdfBytes), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${originalName}-ondertekend.pdf"`,
      },
    })
  } catch (err: unknown) {
    console.error('sign-pdf error:', err)
    return NextResponse.json({ error: 'Ondertekenen mislukt' }, { status: 500 })
  }
}

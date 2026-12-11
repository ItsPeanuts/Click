import { NextRequest, NextResponse } from 'next/server'
import { guardProcessing } from '@/lib/processGuard'
import { encryptPdf } from '@/lib/qpdf'

export const runtime = 'nodejs'
export const maxDuration = 60

export async function POST(req: NextRequest) {
  const blocked = await guardProcessing(req)
  if (blocked) return blocked

  try {
    const formData = await req.formData()
    const file = formData.get('files') as File | null
    const password = ((formData.get('password') as string) || '').trim()
    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    if (password.length < 4) {
      return NextResponse.json({ error: 'Kies een wachtwoord van minimaal 4 tekens.' }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const out = await encryptPdf(buffer, password)
    const originalName = file.name.replace(/\.pdf$/i, '')

    return new NextResponse(Buffer.from(out), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${originalName}-beveiligd.pdf"`,
      },
    })
  } catch (err: unknown) {
    console.error('protect-pdf error:', err)
    return NextResponse.json({ error: 'PDF beveiligen mislukt' }, { status: 500 })
  }
}

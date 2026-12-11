import { PDFDocument, StandardFonts, rgb, PageSizes } from 'pdf-lib'

// Replace characters the WinAnsi standard font cannot draw, so generated text
// PDFs never throw. Keeps Latin-script accents (CP1252).
export function toWinAnsi(text: string): string {
  return text
    .replace(/[‘’‚‛]/g, "'")
    .replace(/[“”„‟]/g, '"')
    .replace(/[–—−]/g, '-')
    .replace(/…/g, '...')
    .replace(/[   ]/g, ' ')
    .replace(/[•·●▪]/g, '-')
    .replace(/€/g, 'EUR')
    .replace(/\t/g, '    ')
    .replace(/[^\n\x20-\x7E¡-ÿ]/g, '')
}

const MARGIN = 50
const FONT_SIZE = 11
const LINE_HEIGHT = 15

// Render plain text to a simple, paginated A4 PDF.
export async function textToPdf(content: string): Promise<Uint8Array> {
  const text = toWinAnsi(content)
  const pdf = await PDFDocument.create()
  const font = await pdf.embedFont(StandardFonts.Helvetica)
  const [pageW, pageH] = PageSizes.A4
  const maxWidth = pageW - MARGIN * 2

  const wrapped: string[] = []
  for (const line of text.split('\n')) {
    const words = line.split(' ')
    let cur = ''
    for (const w of words) {
      const cand = cur ? `${cur} ${w}` : w
      if (font.widthOfTextAtSize(cand, FONT_SIZE) > maxWidth && cur) {
        wrapped.push(cur)
        cur = w
      } else {
        cur = cand
      }
    }
    wrapped.push(cur)
  }

  const perPage = Math.floor((pageH - MARGIN * 2) / LINE_HEIGHT)
  let i = 0
  while (i < wrapped.length) {
    const page = pdf.addPage(PageSizes.A4)
    let y = pageH - MARGIN
    for (let k = 0; k < perPage && i < wrapped.length; k++, i++) {
      if (wrapped[i].trim()) {
        page.drawText(wrapped[i], { x: MARGIN, y, size: FONT_SIZE, font, color: rgb(0, 0, 0) })
      }
      y -= LINE_HEIGHT
    }
  }
  return pdf.save()
}

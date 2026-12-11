import { execFile } from 'child_process'
import { promisify } from 'util'
import { mkdtemp, writeFile, readFile, readdir, rm } from 'fs/promises'
import { tmpdir } from 'os'
import { join } from 'path'

const execFileAsync = promisify(execFile)

// Guardrail: OCR is CPU-heavy, so cap pages to keep requests within the proxy
// timeout. Larger scans should be split first.
export const OCR_MAX_PAGES = 30
const BIG = 64 * 1024 * 1024

function pageNumber(name: string): number {
  const m = name.match(/(\d+)\.png$/)
  return m ? parseInt(m[1], 10) : 0
}

async function countPages(pdfPath: string): Promise<number> {
  try {
    const { stdout } = await execFileAsync('pdfinfo', [pdfPath], { timeout: 20_000 })
    const m = stdout.match(/Pages:\s+(\d+)/)
    return m ? parseInt(m[1], 10) : 0
  } catch {
    return 0
  }
}

/**
 * Make a (scanned) PDF searchable with Tesseract OCR.
 * Rasterises each page to a 300 DPI image, runs OCR to produce a per-page PDF
 * with an invisible text layer over the original image, then merges them.
 * Recognises Dutch and English. Returns a searchable PDF.
 */
export async function ocrPdf(input: Buffer): Promise<Buffer> {
  const dir = await mkdtemp(join(tmpdir(), 'ocr-'))
  try {
    const inputPath = join(dir, 'input.pdf')
    await writeFile(inputPath, input)

    const pages = await countPages(inputPath)
    if (pages > OCR_MAX_PAGES) {
      throw new Error(
        `Dit document heeft ${pages} pagina's. OCR werkt tot ${OCR_MAX_PAGES} pagina's; splits het bestand eerst.`
      )
    }

    // 1. Rasterise pages to PNG at 300 DPI.
    await execFileAsync(
      'pdftoppm',
      ['-png', '-r', '300', '-f', '1', '-l', String(OCR_MAX_PAGES), inputPath, join(dir, 'page')],
      { timeout: 240_000, maxBuffer: BIG }
    )

    const pngs = (await readdir(dir))
      .filter((f) => f.startsWith('page') && f.endsWith('.png'))
      .sort((a, b) => pageNumber(a) - pageNumber(b))
    if (pngs.length === 0) throw new Error('Kon geen paginas uit de PDF lezen')

    // 2. OCR each page into a searchable single-page PDF (image + text layer).
    const pagePdfs: string[] = []
    for (const png of pngs) {
      const base = join(dir, png.replace(/\.png$/, ''))
      await execFileAsync('tesseract', [join(dir, png), base, '-l', 'nld+eng', 'pdf'], {
        timeout: 180_000,
        maxBuffer: BIG,
      })
      pagePdfs.push(`${base}.pdf`)
    }

    // 3. Merge the per-page PDFs into one searchable document.
    if (pagePdfs.length === 1) return await readFile(pagePdfs[0])
    const outPath = join(dir, 'searchable.pdf')
    await execFileAsync('pdfunite', [...pagePdfs, outPath], { timeout: 60_000, maxBuffer: BIG })
    return await readFile(outPath)
  } finally {
    await rm(dir, { recursive: true, force: true }).catch(() => {})
  }
}

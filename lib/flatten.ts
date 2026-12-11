import { execFile } from 'child_process'
import { promisify } from 'util'
import { mkdtemp, writeFile, readFile, readdir, rm } from 'fs/promises'
import { tmpdir } from 'os'
import { join } from 'path'
import { PDFDocument } from 'pdf-lib'

const execFileAsync = promisify(execFile)
const DPI = 150
const FLATTEN_MAX_PAGES = 50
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
 * Flatten a PDF to images and rebuild it, so every page becomes a picture.
 * Any hidden text layer (e.g. text covered by a white box during editing) is
 * permanently gone: the visible result is identical, but nothing underneath
 * can be copied, searched or recovered. No AI involved.
 */
export async function flattenPdf(input: Buffer): Promise<Buffer> {
  const dir = await mkdtemp(join(tmpdir(), 'flat-'))
  try {
    const inputPath = join(dir, 'input.pdf')
    await writeFile(inputPath, input)

    const pages = await countPages(inputPath)
    if (pages > FLATTEN_MAX_PAGES) {
      throw new Error(
        `Dit document heeft ${pages} pagina's. Definitief maken werkt tot ${FLATTEN_MAX_PAGES} pagina's.`
      )
    }

    await execFileAsync(
      'pdftoppm',
      ['-png', '-r', String(DPI), '-f', '1', '-l', String(FLATTEN_MAX_PAGES), inputPath, join(dir, 'page')],
      { timeout: 180_000, maxBuffer: BIG }
    )

    const pngs = (await readdir(dir))
      .filter((f) => f.startsWith('page') && f.endsWith('.png'))
      .sort((a, b) => pageNumber(a) - pageNumber(b))
    if (pngs.length === 0) throw new Error('Kon de PDF niet verwerken')

    const out = await PDFDocument.create()
    const scale = 72 / DPI // image pixels -> PDF points, keeps the physical size
    for (const name of pngs) {
      const png = await out.embedPng(await readFile(join(dir, name)))
      const w = png.width * scale
      const h = png.height * scale
      const page = out.addPage([w, h])
      page.drawImage(png, { x: 0, y: 0, width: w, height: h })
    }
    return Buffer.from(await out.save())
  } finally {
    await rm(dir, { recursive: true, force: true }).catch(() => {})
  }
}

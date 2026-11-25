import { execFile } from 'child_process'
import { promisify } from 'util'
import { mkdtemp, writeFile, readFile, rm } from 'fs/promises'
import { tmpdir } from 'os'
import { join } from 'path'

const execFileAsync = promisify(execFile)

// Office formats that should be rendered 1:1 (with layout, fonts, images,
// tables) by LibreOffice rather than the lightweight text pipeline.
export const OFFICE_EXTENSIONS = ['docx', 'doc', 'odt', 'rtf'] as const

function resolveBinary(): string {
  if (process.env.LIBREOFFICE_PATH) return process.env.LIBREOFFICE_PATH
  return '/usr/bin/soffice'
}

/**
 * Convert a Word/office document to PDF using headless LibreOffice.
 * Each call uses an isolated temp dir + user profile so concurrent
 * conversions never collide on LibreOffice's profile lock.
 */
export async function convertOfficeToPdf(
  input: Buffer,
  ext: string,
  // Let LibreOffice auto-select the right export filter from the document type
  // (writer for .docx, impress for .pptx, etc.). Forcing a filter breaks when
  // the detected type does not match it.
  convertTo = 'pdf'
): Promise<Buffer> {
  const dir = await mkdtemp(join(tmpdir(), 'doc2pdf-'))
  try {
    const inputPath = join(dir, `input.${ext}`)
    await writeFile(inputPath, input)

    const profileUrl = `file://${join(dir, 'profile')}`
    await execFileAsync(
      resolveBinary(),
      [
        '--headless',
        '--norestore',
        '--nolockcheck',
        `-env:UserInstallation=${profileUrl}`,
        '--convert-to',
        convertTo,
        '--outdir',
        dir,
        inputPath,
      ],
      { timeout: 50_000, maxBuffer: 20 * 1024 * 1024 }
    )

    return await readFile(join(dir, 'input.pdf'))
  } finally {
    await rm(dir, { recursive: true, force: true }).catch(() => {})
  }
}

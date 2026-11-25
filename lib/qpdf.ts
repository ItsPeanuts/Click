import { execFile } from 'child_process'
import { promisify } from 'util'
import { mkdtemp, writeFile, readFile, rm } from 'fs/promises'
import { tmpdir } from 'os'
import { join } from 'path'

const execFileAsync = promisify(execFile)
const BIN = process.env.QPDF_PATH || '/usr/bin/qpdf'
const BIG = 64 * 1024 * 1024

// qpdf exit code 3 = warnings only (output still written) → treat as success.
async function runQpdf(args: string[]): Promise<void> {
  try {
    await execFileAsync(BIN, args, { timeout: 60_000, maxBuffer: BIG })
  } catch (e) {
    const err = e as { code?: number }
    if (err.code === 3) return
    throw e
  }
}

async function withTemp<T>(fn: (inp: string, out: string) => Promise<T>): Promise<T> {
  const dir = await mkdtemp(join(tmpdir(), 'qpdf-'))
  try {
    return await fn(join(dir, 'in.pdf'), join(dir, 'out.pdf'))
  } finally {
    await rm(dir, { recursive: true, force: true }).catch(() => {})
  }
}

// Password-protect a PDF (256-bit AES). The password is required to open it.
export async function encryptPdf(input: Buffer, password: string): Promise<Buffer> {
  return withTemp(async (inp, out) => {
    await writeFile(inp, input)
    await runQpdf(['--encrypt', password, password, '256', '--', inp, out])
    return readFile(out)
  })
}

// Remove the password from a PDF (the current password must be supplied).
export async function decryptPdf(input: Buffer, password: string): Promise<Buffer> {
  return withTemp(async (inp, out) => {
    await writeFile(inp, input)
    try {
      await runQpdf([`--password=${password}`, '--decrypt', inp, out])
    } catch (e) {
      const err = e as { stderr?: string }
      if ((err.stderr || '').toLowerCase().includes('password')) {
        throw new Error('Onjuist wachtwoord. Controleer het wachtwoord en probeer opnieuw.')
      }
      throw e
    }
    return readFile(out)
  })
}

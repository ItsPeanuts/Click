'use client'

import { useRef, useState } from 'react'
import PaywallModal from './PaywallModal'

export default function SignPdf() {
  const [file, setFile] = useState<File | null>(null)
  const [page, setPage] = useState('last')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)
  const [downloadName, setDownloadName] = useState('ondertekend.pdf')
  const [showPaywall, setShowPaywall] = useState(false)
  const [hasDrawn, setHasDrawn] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const getPos = (e: React.PointerEvent) => {
    const c = canvasRef.current!
    const r = c.getBoundingClientRect()
    return { x: (e.clientX - r.left) * (c.width / r.width), y: (e.clientY - r.top) * (c.height / r.height) }
  }
  const start = (e: React.PointerEvent) => {
    drawing.current = true
    const ctx = canvasRef.current!.getContext('2d')!
    const { x, y } = getPos(e)
    ctx.beginPath(); ctx.moveTo(x, y)
  }
  const move = (e: React.PointerEvent) => {
    if (!drawing.current) return
    const ctx = canvasRef.current!.getContext('2d')!
    const { x, y } = getPos(e)
    ctx.lineTo(x, y); ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.strokeStyle = '#111827'; ctx.stroke()
    setHasDrawn(true)
  }
  const end = () => { drawing.current = false }
  const clearSig = () => {
    const c = canvasRef.current!
    c.getContext('2d')!.clearRect(0, 0, c.width, c.height)
    setHasDrawn(false)
  }

  const submit = async () => {
    if (!file || !hasDrawn) return
    setBusy(true); setError('')
    const signature = canvasRef.current!.toDataURL('image/png')
    const fd = new FormData()
    fd.append('files', file); fd.append('signature', signature); fd.append('page', page)
    try {
      const res = await fetch('/api/process/sign-pdf', { method: 'POST', body: fd })
      if (res.status === 402) { setBusy(false); setShowPaywall(true); return }
      if (!res.ok) throw new Error((await res.json().catch(() => ({ error: 'Mislukt' }))).error)
      const blob = await res.blob()
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadName((file.name.replace(/\.pdf$/i, '') || 'document') + '-ondertekend.pdf')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ondertekenen mislukt')
    } finally {
      setBusy(false)
    }
  }

  if (downloadUrl) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-1">Ondertekend</h2>
        <p className="text-gray-400 text-sm mb-6">Je handtekening staat op de PDF.</p>
        <a href={downloadUrl} download={downloadName} className="btn-primary inline-block mb-4">Download PDF</a>
        <br />
        <button onClick={() => { setDownloadUrl(null); setFile(null); clearSig() }} className="text-sm text-gray-400 hover:text-gray-700 mt-2">
          Nog een PDF ondertekenen
        </button>
      </div>
    )
  }

  return (
    <>
      {showPaywall && <PaywallModal onClose={() => setShowPaywall(false)} />}
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">PDF ondertekenen</h1>
          <p className="text-gray-500 mt-2">Upload een PDF en zet je handtekening eronder.</p>
        </div>

        <div className="upload-zone mb-4" onClick={() => fileRef.current?.click()}>
          <input ref={fileRef} type="file" accept=".pdf,application/pdf" className="hidden"
            onChange={(e) => { setFile(e.target.files?.[0] ?? null); setError('') }} />
          <p className="font-semibold text-gray-700 text-sm">{file ? file.name : 'Klik om je PDF te kiezen'}</p>
          <p className="text-xs text-gray-400 mt-1">Max 50MB</p>
        </div>

        <label className="block text-sm font-medium text-gray-700 mb-1">Teken je handtekening</label>
        <div className="border border-gray-300 rounded-lg bg-white">
          <canvas
            ref={canvasRef} width={600} height={180}
            className="w-full touch-none rounded-lg"
            style={{ height: 180 }}
            onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerLeave={end}
          />
        </div>
        <div className="flex items-center justify-between mt-2 mb-4">
          <button onClick={clearSig} className="text-sm text-gray-400 hover:text-gray-700">Wissen</button>
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">Plaatsen op:</label>
            <select value={page} onChange={(e) => setPage(e.target.value)} className="border border-gray-200 rounded-lg px-2 py-1 text-sm">
              <option value="last">Laatste pagina</option>
              <option value="first">Eerste pagina</option>
              <option value="all">Alle pagina&apos;s</option>
            </select>
          </div>
        </div>

        {error && <div className="mb-4 bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">{error}</div>}

        <div className="text-center">
          <button onClick={submit} disabled={!file || !hasDrawn || busy} className="btn-primary w-full max-w-xs">
            {busy ? 'Bezig...' : 'Onderteken PDF'}
          </button>
          <p className="text-xs text-gray-400 mt-3">Bestanden worden na verwerking verwijderd.</p>
        </div>
      </div>
    </>
  )
}

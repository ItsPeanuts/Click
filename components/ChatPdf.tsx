'use client'

import { useRef, useState } from 'react'
import PaywallModal from './PaywallModal'

interface Msg { role: 'user' | 'assistant'; content: string }

export default function ChatPdf() {
  const [text, setText] = useState<string | null>(null)
  const [fileName, setFileName] = useState('')
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPaywall, setShowPaywall] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const loadFile = async (f: File) => {
    setError(''); setLoading(true)
    const fd = new FormData(); fd.append('files', f)
    try {
      const res = await fetch('/api/ai/pdf-extract', { method: 'POST', body: fd })
      if (res.status === 402) { setShowPaywall(true); return }
      if (!res.ok) throw new Error((await res.json().catch(() => ({ error: 'Mislukt' }))).error)
      const d = await res.json()
      setText(d.text); setFileName(f.name); setMessages([])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Kon de PDF niet lezen')
    } finally {
      setLoading(false)
    }
  }

  const send = async () => {
    const q = input.trim()
    if (!q || !text || loading) return
    const next: Msg[] = [...messages, { role: 'user', content: q }]
    setMessages(next); setInput(''); setLoading(true); setError('')
    try {
      const res = await fetch('/api/ai/pdf-chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, messages: next }),
      })
      if (!res.ok) throw new Error((await res.json().catch(() => ({ error: 'Mislukt' }))).error)
      const d = await res.json()
      setMessages([...next, { role: 'assistant', content: d.reply || '…' }])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Er ging iets mis')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {showPaywall && <PaywallModal onClose={() => setShowPaywall(false)} />}
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Chat met je PDF</h1>
          <p className="text-gray-500 mt-2">Upload een PDF en stel er vragen over in gewone taal.</p>
        </div>

        {!text ? (
          <div className="upload-zone" onClick={() => fileRef.current?.click()}>
            <input ref={fileRef} type="file" accept=".pdf,application/pdf" className="hidden"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) loadFile(f) }} />
            <p className="font-semibold text-gray-700 text-sm">{loading ? 'PDF lezen...' : 'Klik om je PDF te kiezen'}</p>
            <p className="text-xs text-gray-400 mt-1">Max 50MB</p>
          </div>
        ) : (
          <div className="border border-gray-200 rounded-2xl overflow-hidden">
            <div className="bg-gray-50 border-b border-gray-200 px-4 py-2 text-sm text-gray-600 flex items-center justify-between">
              <span className="truncate">📄 {fileName}</span>
              <button onClick={() => { setText(null); setMessages([]) }} className="text-gray-400 hover:text-gray-700 text-xs shrink-0 ml-2">Andere PDF</button>
            </div>
            <div className="p-4 space-y-3 min-h-[240px] max-h-[420px] overflow-y-auto">
              {messages.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-8">Stel een vraag, bijvoorbeeld &quot;Wat is de kern van dit document?&quot;</p>
              )}
              {messages.map((m, i) => (
                <div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}>
                  <div className={`inline-block px-3 py-2 rounded-2xl text-sm max-w-[85%] whitespace-pre-wrap ${m.role === 'user' ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && <div className="text-left"><div className="inline-block px-3 py-2 rounded-2xl text-sm bg-gray-100 text-gray-400">Aan het typen...</div></div>}
            </div>
            <div className="border-t border-gray-200 p-3 flex gap-2">
              <input
                value={input} onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') send() }}
                placeholder="Stel een vraag over je PDF..."
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <button onClick={send} disabled={loading || !input.trim()} className="bg-teal-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-teal-700 disabled:opacity-50 text-sm">
                Stuur
              </button>
            </div>
          </div>
        )}
        {error && <div className="mt-4 bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">{error}</div>}
      </div>
    </>
  )
}

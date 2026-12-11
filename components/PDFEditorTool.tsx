'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import PDFViewer from './PDFViewer'
import AIEditSidebar, { type Message } from './AIEditSidebar'
import PaywallModal from './PaywallModal'
import type { DocumentLayout } from '@/lib/pdfEditTools'

type Phase = 'upload' | 'editor'

export default function PDFEditorTool() {
  const [phase, setPhase] = useState<Phase>('upload')
  const [pdfBase64, setPdfBase64] = useState<string>('')
  const [pdfUrl, setPdfUrl] = useState<string>('')
  const [layout, setLayout] = useState<DocumentLayout | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [showPaywall, setShowPaywall] = useState(false)
  const [flattening, setFlattening] = useState(false)
  const [flattenError, setFlattenError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const loadPDF = useCallback(async (file: File) => {
    setIsLoading(true)
    setUploadError(null)

    try {
      // Convert file to base64
      const arrayBuffer = await file.arrayBuffer()
      const bytes = new Uint8Array(arrayBuffer)
      const base64 = Buffer.from(bytes).toString('base64')

      // Create blob URL for viewer
      const blob = new Blob([bytes], { type: 'application/pdf' })
      const url = URL.createObjectURL(blob)

      // Extract layout
      const formData = new FormData()
      formData.append('file', file)
      const layoutRes = await fetch('/api/ai/extract-layout', {
        method: 'POST',
        body: formData,
      })

      if (!layoutRes.ok) {
        throw new Error('Kon PDF layout niet lezen')
      }

      const extractedLayout: DocumentLayout = await layoutRes.json()

      setPdfBase64(base64)
      setPdfUrl(url)
      setLayout(extractedLayout)
      setMessages([])
      setPhase('editor')
    } catch (err: unknown) {
      setUploadError(err instanceof Error ? err.message : 'Upload mislukt')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const handleFiles = useCallback(
    (fileList: FileList | null) => {
      const file = fileList?.[0]
      if (!file) return
      if (file.type !== 'application/pdf') {
        setUploadError('Alleen PDF-bestanden zijn toegestaan')
        return
      }
      loadPDF(file)
    },
    [loadPDF]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragOver(false)
      handleFiles(e.dataTransfer.files)
    },
    [handleFiles]
  )

  const handleSend = useCallback(async () => {
    if (!input.trim() || isThinking || !pdfBase64 || !layout) return

    const userMessage: Message = { role: 'user', content: input.trim() }
    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setInput('')
    setIsThinking(true)

    try {
      // Send to AI edit endpoint (only pass previous assistant/user messages, not layout)
      const chatHistory = messages.map((m) => ({ role: m.role, content: m.content }))

      const res = await fetch('/api/ai/edit-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pdfBase64,
          layout,
          messages: chatHistory,
          instruction: input.trim(),
        }),
      })

      if (res.status === 402) {
        setMessages(messages) // revert user message
        setInput(input.trim())
        setShowPaywall(true)
        return
      }

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'AI bewerking mislukt' }))
        throw new Error(err.error || 'AI bewerking mislukt')
      }

      const data: { pdfBase64: string; message: string } = await res.json()

      // Update PDF
      const newBytes = Buffer.from(data.pdfBase64, 'base64')
      const newBlob = new Blob([newBytes], { type: 'application/pdf' })

      // Revoke old URL
      if (pdfUrl) URL.revokeObjectURL(pdfUrl)

      const newUrl = URL.createObjectURL(newBlob)
      setPdfBase64(data.pdfBase64)
      setPdfUrl(newUrl)

      // Re-extract layout with updated PDF
      const formData = new FormData()
      formData.append('file', new File([newBlob], 'document.pdf', { type: 'application/pdf' }))
      const layoutRes = await fetch('/api/ai/extract-layout', {
        method: 'POST',
        body: formData,
      })
      if (layoutRes.ok) {
        const newLayout: DocumentLayout = await layoutRes.json()
        setLayout(newLayout)
      }

      // Add AI response
      setMessages([...newMessages, { role: 'assistant', content: data.message }])
    } catch (err: unknown) {
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          content: `Er ging iets mis: ${err instanceof Error ? err.message : 'Onbekende fout'}`,
        },
      ])
    } finally {
      setIsThinking(false)
    }
  }, [input, isThinking, pdfBase64, pdfUrl, layout, messages])

  // Auto-load PDF dropped from homepage hero
  useEffect(() => {
    const dataUrl = sessionStorage.getItem('heroUploadPDF')
    const name = sessionStorage.getItem('heroUploadName') ?? 'document.pdf'
    if (!dataUrl) return
    sessionStorage.removeItem('heroUploadPDF')
    sessionStorage.removeItem('heroUploadName')
    try {
      const base64 = dataUrl.split(',')[1]
      const binaryStr = atob(base64)
      const bytes = new Uint8Array(binaryStr.length)
      for (let i = 0; i < binaryStr.length; i++) {
        bytes[i] = binaryStr.charCodeAt(i)
      }
      const file = new File([bytes], name, { type: 'application/pdf' })
      loadPDF(file)
    } catch {
      // silently fail — user can upload manually
    }
  }, [loadPDF])

  const handleReset = useCallback(() => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl)
    setPdfBase64('')
    setPdfUrl('')
    setLayout(null)
    setMessages([])
    setInput('')
    setPhase('upload')
    if (inputRef.current) inputRef.current.value = ''
  }, [pdfUrl])

  const downloadPDF = useCallback(() => {
    if (!pdfUrl) return
    const a = document.createElement('a')
    a.href = pdfUrl
    a.download = 'bewerkt-document.pdf'
    a.click()
  }, [pdfUrl])

  // Flatten the edited PDF to images so hidden/original text is truly removed.
  const makeFinal = useCallback(async () => {
    if (!pdfBase64 || flattening) return
    setFlattening(true)
    setFlattenError(null)
    try {
      const res = await fetch('/api/ai/flatten-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pdfBase64 }),
      })
      if (!res.ok) {
        const e = await res.json().catch(() => ({ error: 'Definitief maken mislukt' }))
        throw new Error(e.error || 'Definitief maken mislukt')
      }
      const data: { pdfBase64: string } = await res.json()
      const blob = new Blob([Buffer.from(data.pdfBase64, 'base64')], { type: 'application/pdf' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'definitief-document.pdf'
      a.click()
      URL.revokeObjectURL(url)
    } catch (err: unknown) {
      setFlattenError(err instanceof Error ? err.message : 'Definitief maken mislukt')
    } finally {
      setFlattening(false)
    }
  }, [pdfBase64, flattening])

  // ── Upload phase ──
  if (phase === 'upload') {
    return (
      <>
        {showPaywall && <PaywallModal onClose={() => setShowPaywall(false)} />}
        <div className="max-w-xl mx-auto py-16 px-4">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 bg-teal-50 text-teal-600 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
              </svg>
              Powered by Claude AI
            </div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">AI PDF Editor</h1>
            <p className="text-gray-500 mt-2 text-sm leading-relaxed">
              Upload your PDF and describe what to change — the AI handles the rest.
            </p>
          </div>

          {/* Upload zone */}
          <div
            className={`rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-200 p-12 text-center
              ${dragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-gray-50/40'}
              ${isLoading ? 'pointer-events-none' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => !isLoading && inputRef.current?.click()}
          >
            <input
              ref={inputRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
            {isLoading ? (
              <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Analysing PDF layout…</p>
                  <p className="text-gray-400 text-xs mt-1">This takes a few seconds</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${dragOver ? 'bg-blue-100' : 'bg-gray-100'}`}>
                  <svg className={`w-7 h-7 transition-colors ${dragOver ? 'text-blue-600' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">
                    {dragOver ? 'Drop to load PDF' : 'Drop your PDF here'}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">
                    or <span className="text-blue-600 font-medium">click to select</span> · Max 50MB · PDF only
                  </p>
                </div>
              </div>
            )}
          </div>

          {uploadError && (
            <div className="mt-3 bg-red-50 border border-red-100 text-red-600 rounded-xl px-4 py-3 text-sm">
              {uploadError}
            </div>
          )}

          {/* Capabilities */}
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              {
                icon: 'M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125',
                title: 'Edit text',
                desc: 'Replace or remove existing text',
              },
              {
                icon: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z',
                title: 'Layout-aware',
                desc: 'AI understands exact positions',
              },
              {
                icon: 'M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5z',
                title: 'Add images',
                desc: 'Insert images at exact positions',
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="bg-gray-50 rounded-xl p-4 text-center">
                <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center mx-auto mb-2 shadow-sm">
                  <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                  </svg>
                </div>
                <p className="font-medium text-gray-800 text-xs">{title}</p>
                <p className="text-gray-400 text-xs mt-0.5 leading-tight">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </>
    )
  }

  // ── Editor phase ──
  return (
    <>
      {showPaywall && <PaywallModal onClose={() => setShowPaywall(false)} />}

      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 bg-white">
        <button
          onClick={handleReset}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Nieuwe PDF
        </button>
        <p className="text-sm text-gray-600 font-medium hidden sm:block">AI PDF Editor</p>
        <div className="flex items-center gap-2">
          {/* Maak definitief + uitleg-tooltip */}
          <div className="flex items-center gap-1">
            <button
              onClick={makeFinal}
              disabled={flattening}
              className="flex items-center gap-1 text-sm border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
            >
              {flattening ? (
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              {flattening ? 'Bezig…' : 'Maak definitief'}
            </button>
            <span className="relative group/info flex items-center">
              <svg aria-label="Wat doet deze knop?" tabIndex={0} className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-help outline-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5M12 7.5h.01" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="pointer-events-none absolute right-0 top-7 z-30 hidden group-hover/info:block group-focus-within/info:block w-64 bg-gray-900 text-white text-xs leading-relaxed rounded-lg px-3 py-2 shadow-lg text-left font-normal">
                Zet je bewerkte PDF vast als afbeelding. De aanpassingen blijven precies zichtbaar, maar de oorspronkelijke (vervangen) tekst is daarna niet meer te kopiëren of terug te halen.
              </span>
            </span>
          </div>

          <button
            onClick={downloadPDF}
            className="flex items-center gap-1 text-sm bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3 py-1.5 rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Download PDF
          </button>
        </div>
      </div>
      {flattenError && (
        <div className="bg-red-50 border-b border-red-100 text-red-600 text-sm px-4 py-2 text-center">{flattenError}</div>
      )}

      {/* Split screen */}
      <div
        className="flex flex-col lg:flex-row"
        style={{ height: 'calc(100vh - 112px)' }}
      >
        {/* PDF Viewer */}
        <div className="flex-1 lg:w-[60%] min-h-[40vh] lg:min-h-0 overflow-hidden">
          <PDFViewer pdfUrl={pdfUrl} />
        </div>

        {/* AI Sidebar */}
        <div className="lg:w-[40%] h-[50vh] lg:h-full min-h-0 border-t lg:border-t-0">
          <AIEditSidebar
            messages={messages}
            input={input}
            isThinking={isThinking}
            onInputChange={setInput}
            onSend={handleSend}
          />
        </div>
      </div>
    </>
  )
}

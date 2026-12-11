'use client'

import { useState, useRef, useCallback } from 'react'
import PaywallModal from '@/components/PaywallModal'

type State = 'idle' | 'loading' | 'done' | 'error'

interface SummaryResult {
  summary: string
  pageCount: number
  wordCount: number
}

export default function PDFSummarizer() {
  const [state, setState] = useState<State>('idle')
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<SummaryResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [showPaywall, setShowPaywall] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFiles = useCallback((fileList: FileList | null) => {
    const f = fileList?.[0]
    if (!f) return
    setFile(f)
    setState('idle')
    setResult(null)
    setError(null)
  }, [])

  const handleSubmit = async () => {
    if (!file) return
    setState('loading')
    setError(null)

    const formData = new FormData()
    formData.append('files', file)

    try {
      const res = await fetch('/api/process/summarize-pdf', {
        method: 'POST',
        body: formData,
      })

      if (res.status === 402) {
        setState('idle')
        setShowPaywall(true)
        return
      }

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'Summarization failed' }))
        throw new Error(err.error || 'Summarization failed')
      }

      const data: SummaryResult = await res.json()
      setResult(data)
      setState('done')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setState('error')
    }
  }

  const reset = () => {
    setFile(null)
    setResult(null)
    setError(null)
    setState('idle')
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <>
      {showPaywall && <PaywallModal onClose={() => setShowPaywall(false)} />}
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">AI PDF Summarizer</h1>
          <p className="text-gray-500 mt-2">
            Upload a PDF and get an instant AI-generated summary with key points.
          </p>
        </div>

        {state !== 'done' && (
          <div
            className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files) }}
            onClick={() => inputRef.current?.click()}
          >
            <input
              ref={inputRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
            {file ? (
              <div>
                <div className="text-2xl mb-2">📎</div>
                <p className="font-semibold text-gray-800">{file.name}</p>
                <p className="text-sm text-gray-400 mt-1">Click to change</p>
              </div>
            ) : (
              <div>
                <div className="text-4xl mb-3">🤖</div>
                <p className="font-semibold text-gray-700">Drop your PDF here or click to upload</p>
                <p className="text-sm text-gray-400 mt-1">Max 50MB</p>
              </div>
            )}
          </div>
        )}

        {state === 'error' && (
          <div className="mt-4 bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {state === 'done' && result ? (
          <div className="mt-4">
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
              <span>📄 {result.pageCount} pages</span>
              <span>📝 ~{result.wordCount.toLocaleString()} words</span>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-3">Summary</h2>
              <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                {result.summary}
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => {
                  const blob = new Blob([result.summary], { type: 'text/plain' })
                  const url = URL.createObjectURL(blob)
                  const a = document.createElement('a')
                  a.href = url
                  a.download = 'summary.txt'
                  a.click()
                }}
                className="btn-primary text-sm py-2 px-4"
              >
                Download summary
              </button>
              <button onClick={reset} className="btn-secondary text-sm py-2 px-4">
                Summarize another
              </button>
            </div>
          </div>
        ) : state !== 'done' ? (
          <div className="mt-6 text-center">
            <button
              onClick={handleSubmit}
              disabled={!file || state === 'loading'}
              className="btn-primary w-full max-w-xs"
            >
              {state === 'loading' ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  AI is reading your PDF...
                </span>
              ) : 'Summarize with AI'}
            </button>
            <p className="text-xs text-gray-400 mt-3">1 free summary per day · Files deleted after 24h</p>
          </div>
        ) : null}
      </div>
    </>
  )
}

'use client'

import { useRouter } from 'next/navigation'
import { useCallback, useRef, useState } from 'react'
import { useLanguage } from '@/lib/LanguageContext'

export default function HeroUpload() {
  const router = useRouter()
  const [dragOver, setDragOver] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { t } = useLanguage()

  const handleFile = useCallback(
    (file: File) => {
      if (file.type !== 'application/pdf') {
        setError(t('upload.errorPdf'))
        return
      }
      if (file.size > 52_428_800) {
        setError(t('upload.errorSize'))
        return
      }
      setLoading(true)
      setError(null)
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const dataUrl = e.target?.result as string
          sessionStorage.setItem('heroUploadPDF', dataUrl)
          sessionStorage.setItem('heroUploadName', file.name)
          router.push('/tools/pdf-bewerken')
        } catch {
          setError(t('upload.errorLoad'))
          setLoading(false)
        }
      }
      reader.onerror = () => {
        setError(t('upload.errorRead'))
        setLoading(false)
      }
      reader.readAsDataURL(file)
    },
    [router, t]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragOver(false)
      const file = e.dataTransfer.files[0]
      if (file) handleFile(file)
    },
    [handleFile]
  )

  return (
    <div className="w-full max-w-lg mx-auto">
      <div
        className={`relative rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-200 p-10 text-center select-none
          ${dragOver
            ? 'border-blue-500 bg-blue-50 scale-[1.01]'
            : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-gray-50/40'}
          ${loading ? 'pointer-events-none' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !loading && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
        />

        {loading ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">{t('upload.opening')}</p>
              <p className="text-gray-400 text-xs mt-1">{t('upload.analysing')}</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${dragOver ? 'bg-blue-100' : 'bg-gray-100'}`}>
              <svg
                className={`w-7 h-7 transition-colors ${dragOver ? 'text-blue-600' : 'text-gray-400'}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">
                {dragOver ? t('upload.dropActive') : t('upload.drop')}
              </p>
              <p className="text-gray-400 text-xs mt-1">
                {t('uploader.or')} <span className="text-blue-600 font-medium">{t('upload.clickToSelect')}</span> · {t('upload.maxSize')}
              </p>
            </div>
          </div>
        )}
      </div>

      {error && (
        <p className="text-red-500 text-xs text-center mt-2">{error}</p>
      )}
    </div>
  )
}

'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useLanguage } from '@/lib/LanguageContext'

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [toolsOpen, setToolsOpen] = useState(false)
  const { lang, setLang, t } = useLanguage()

  const categories = [
    {
      label: t('nav.convert'),
      color: 'text-red-500',
      tools: [
        { href: '/tools/pdf-naar-word', label: t('nav.pdfToWord'), desc: t('nav.pdfToWordDesc') },
        { href: '/tools/pdf-naar-jpg', label: t('nav.pdfToJpg'), desc: t('nav.pdfToJpgDesc') },
        { href: '/tools/jpg-naar-pdf', label: t('nav.jpgToPdf'), desc: t('nav.jpgToPdfDesc') },
        { href: '/tools/word-naar-pdf', label: t('nav.docToPdf'), desc: t('nav.docToPdfDesc') },
        { href: '/tools/powerpoint-naar-pdf', label: t('nav.ppt'), desc: t('nav.pptDesc') },
        { href: '/tools/pdf-naar-excel', label: t('nav.pdfToExcel'), desc: t('nav.pdfToExcelDesc') },
      ],
    },
    {
      label: t('nav.organize'),
      color: 'text-blue-500',
      tools: [
        { href: '/tools/pdf-samenvoegen', label: t('nav.mergePdf'), desc: t('nav.mergePdfDesc') },
        { href: '/tools/pdf-splitsen', label: t('nav.splitPdf'), desc: t('nav.splitPdfDesc') },
        { href: '/tools/pdf-draaien', label: t('nav.rotatePdf'), desc: t('nav.rotatePdfDesc') },
        { href: '/tools/pdf-paginas-verwijderen', label: t('nav.removePages'), desc: t('nav.removePagesDesc') },
      ],
    },
    {
      label: t('nav.enhance'),
      color: 'text-violet-500',
      tools: [
        { href: '/tools/pdf-comprimeren', label: t('nav.compressPdf'), desc: t('nav.compressPdfDesc') },
        { href: '/tools/pdf-watermerk', label: t('nav.watermark'), desc: t('nav.watermarkDesc') },
        { href: '/tools/pdf-paginanummers', label: t('nav.pageNumbers'), desc: t('nav.pageNumbersDesc') },
        { href: '/tools/pdf-ocr', label: t('nav.ocr'), desc: t('nav.ocrDesc') },
        { href: '/tools/pdf-beveiligen', label: t('nav.protect'), desc: t('nav.protectDesc') },
        { href: '/tools/pdf-ontgrendelen', label: t('nav.unlock'), desc: t('nav.unlockDesc') },
        { href: '/tools/pdf-ondertekenen', label: t('nav.sign'), desc: t('nav.signDesc') },
      ],
    },
    {
      label: t('nav.ai'),
      color: 'text-teal-500',
      tools: [
        { href: '/tools/pdf-bewerken', label: t('nav.aiEditor'), desc: t('nav.aiEditorDesc') },
        { href: '/tools/pdf-samenvatten', label: t('nav.aiSummarizer'), desc: t('nav.aiSummarizerDesc') },
        { href: '/tools/pdf-vertalen', label: t('nav.translate'), desc: t('nav.translateDesc') },
        { href: '/tools/chat-met-pdf', label: t('nav.chat'), desc: t('nav.chatDesc') },
      ],
    },
  ]

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <img src="/logo-vorzapdf.svg" alt="VorzaPDF" className="w-8 h-8 rounded-lg" />
          <span className="font-bold text-violet-700 text-base tracking-tight">VorzaPDF</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {/* Tools dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              {t('nav.allTools')}
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-150 ${toolsOpen ? 'rotate-180' : ''}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Mega dropdown */}
            {toolsOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[600px]">
                <div className="bg-white border border-gray-100 rounded-2xl shadow-xl p-6 grid grid-cols-4 gap-6">
                  {categories.map((cat) => (
                    <div key={cat.label}>
                      <p className={`text-[11px] font-bold uppercase tracking-widest mb-3 ${cat.color}`}>
                        {cat.label}
                      </p>
                      <ul className="space-y-2.5">
                        {cat.tools.map((tool) => (
                          <li key={tool.href}>
                            <Link
                              href={tool.href}
                              className="block group"
                            >
                              <span className="block text-sm font-medium text-gray-800 group-hover:text-blue-600 transition-colors leading-tight">
                                {tool.label}
                              </span>
                              <span className="block text-xs text-gray-400 leading-tight mt-0.5">
                                {tool.desc}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#pricing"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {t('nav.pricing')}
          </Link>

          <Link
            href="/zakelijk"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Zakelijk
          </Link>
        </div>

        {/* CTA area + language toggle */}
        <div className="hidden md:flex items-center gap-2">
          {/* Language toggle */}
          <button
            onClick={() => setLang(lang === 'nl' ? 'en' : 'nl')}
            className="flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-gray-900 px-2 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
            title={lang === 'nl' ? 'Switch to English' : 'Schakel naar Nederlands'}
          >
            <span className="text-base leading-none">{lang === 'nl' ? '🇬🇧' : '🇳🇱'}</span>
            <span className="text-xs">{lang === 'nl' ? 'EN' : 'NL'}</span>
          </button>

          <Link
            href="/login"
            className="text-gray-500 hover:text-gray-900 text-sm font-medium px-3 py-2 transition-colors"
          >
            {t('nav.login')}
          </Link>
          <Link
            href="/tools/pdf-bewerken"
            className="inline-flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
          </svg>
          {t('nav.tryAI')}
          </Link>
        </div>

        {/* Mobile: language + hamburger */}
        <div className="md:hidden flex items-center gap-1">
          <button
            onClick={() => setLang(lang === 'nl' ? 'en' : 'nl')}
            className="p-2 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            <span className="text-base">{lang === 'nl' ? '🇬🇧' : '🇳🇱'}</span>
          </button>
          <button
            className="p-2 rounded-lg hover:bg-gray-50 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? (
              <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-5 space-y-5">
            {categories.map((cat) => (
              <div key={cat.label}>
                <p className={`text-[11px] font-bold uppercase tracking-widest mb-2.5 ${cat.color}`}>
                  {cat.label}
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {cat.tools.map((tool) => (
                    <Link
                      key={tool.href}
                      href={tool.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-sm text-gray-700 hover:text-blue-600 transition-colors py-0.5"
                    >
                      {tool.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="px-4 py-4 border-t border-gray-100 flex items-center justify-between">
            <Link
              href="/#pricing"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-gray-600"
            >
              {t('nav.pricing')}
            </Link>
            <Link
              href="/zakelijk"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-gray-600"
            >
              Zakelijk
            </Link>
            <Link
              href="/tools/pdf-bewerken"
              onClick={() => setMenuOpen(false)}
              className="bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-lg"
            >
              {t('nav.tryAI')}
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

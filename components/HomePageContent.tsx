'use client'

import Link from 'next/link'
import HeroUpload from '@/components/HeroUpload'
import { useLanguage } from '@/lib/LanguageContext'

function Icon({ d, className = 'w-5 h-5' }: { d: string; className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
  )
}

export default function HomePageContent() {
  const { t } = useLanguage()

  const categories = [
    {
      key: 'convert',
      label: t('tools.convert'),
      color: 'text-red-500',
      iconBg: 'bg-red-50 text-red-500',
      tools: [
        { href: '/tools/pdf-naar-word', title: t('tool.pdfToWord'), desc: t('tool.pdfToWordDesc'), badge: t('tool.popular'), icon: 'M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z' },
        { href: '/tools/pdf-naar-jpg', title: t('tool.pdfToJpg'), desc: t('tool.pdfToJpgDesc'), icon: 'M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5z' },
        { href: '/tools/jpg-naar-pdf', title: t('tool.jpgToPdf'), desc: t('tool.jpgToPdfDesc'), icon: 'M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5' },
        { href: '/tools/word-naar-pdf', title: t('tool.docToPdf'), desc: t('tool.docToPdfDesc'), icon: 'M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75' },
        { href: '/tools/powerpoint-naar-pdf', title: t('tool.ppt'), desc: t('tool.pptDesc'), icon: 'M3.75 3v11.25A2.25 2.25 0 006 16.5h12a2.25 2.25 0 002.25-2.25V3m-16.5 0h16.5m-16.5 0h-1.5m18 0h1.5M12 16.5V21m0 0h-3.75M12 21h3.75' },
        { href: '/tools/pdf-naar-excel', title: t('tool.pdfToExcel'), desc: t('tool.pdfToExcelDesc'), icon: 'M3.75 6A2.25 2.25 0 016 3.75h12A2.25 2.25 0 0120.25 6v12A2.25 2.25 0 0118 20.25H6A2.25 2.25 0 013.75 18V6zM3.75 9h16.5M9 3.75v16.5' },
        { href: '/tools/pdf-vertalen', title: t('tool.translate'), desc: t('tool.translateDesc'), icon: 'M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802' },
      ],
    },
    {
      key: 'organize',
      label: t('tools.organize'),
      color: 'text-blue-500',
      iconBg: 'bg-blue-50 text-blue-500',
      tools: [
        { href: '/tools/pdf-samenvoegen', title: t('tool.mergePdf'), desc: t('tool.mergePdfDesc'), icon: 'M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244' },
        { href: '/tools/pdf-splitsen', title: t('tool.splitPdf'), desc: t('tool.splitPdfDesc'), icon: 'M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5' },
        { href: '/tools/pdf-draaien', title: t('tool.rotatePdf'), desc: t('tool.rotatePdfDesc'), icon: 'M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99' },
        { href: '/tools/pdf-paginas-verwijderen', title: t('tool.removePages'), desc: t('tool.removePagesDesc'), icon: 'M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0' },
      ],
    },
    {
      key: 'enhance',
      label: t('tools.enhance'),
      color: 'text-violet-500',
      iconBg: 'bg-violet-50 text-violet-500',
      tools: [
        { href: '/tools/pdf-comprimeren', title: t('tool.compressPdf'), desc: t('tool.compressPdfDesc'), icon: 'M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25' },
        { href: '/tools/pdf-watermerk', title: t('tool.watermark'), desc: t('tool.watermarkDesc'), icon: 'M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3zM6 6h.008v.008H6V6z' },
        { href: '/tools/pdf-paginanummers', title: t('tool.pageNumbers'), desc: t('tool.pageNumbersDesc'), icon: 'M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25' },
        { href: '/tools/pdf-ocr', title: t('tool.ocr'), desc: t('tool.ocrDesc'), icon: 'M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z' },
        { href: '/tools/pdf-beveiligen', title: t('tool.protect'), desc: t('tool.protectDesc'), icon: 'M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z' },
        { href: '/tools/pdf-ontgrendelen', title: t('tool.unlock'), desc: t('tool.unlockDesc'), icon: 'M13.5 10.5V6.75a4.5 4.5 0 119 0v3.75M3.75 21.75h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H3.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z' },
        { href: '/tools/pdf-ondertekenen', title: t('tool.sign'), desc: t('tool.signDesc'), icon: 'M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10' },
        { href: '/tools/chat-met-pdf', title: t('tool.chat'), desc: t('tool.chatDesc'), icon: 'M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z' },
      ],
    },
  ]

  const trustItems = [
    { d: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z', label: t('hero.secure') },
    { d: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z', label: t('hero.filesDeleted') },
    { d: 'M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75', label: t('hero.noSignup') },
    { d: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z', label: t('hero.instant') },
  ]

  const aiCapabilities = [
    { icon: 'M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125', label: t('ai.replaceText') },
    { icon: 'M12 4.5v15m7.5-7.5h-15', label: t('ai.addContent') },
    { icon: 'M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0', label: t('ai.removeText') },
    { icon: 'M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5z', label: t('ai.insertImages') },
    { icon: 'M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18', label: t('ai.summarize') },
    { icon: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z', label: t('ai.smartLayout') },
  ]

  const faqs = [
    { q: t('home.faq.q1'), a: t('home.faq.a1') },
    { q: t('home.faq.q2'), a: t('home.faq.a2') },
    { q: t('home.faq.q3'), a: t('home.faq.a3') },
    { q: t('home.faq.q4'), a: t('home.faq.a4') },
    { q: t('home.faq.q5'), a: t('home.faq.a5') },
  ]

  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white pt-20 pb-20 px-4">
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 bg-teal-50 border border-teal-100 text-teal-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
            {t('hero.badge')}
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.1] mb-4">
            {t('hero.title1')}
            <br />
            <span className="text-teal-600">{t('hero.title2')}</span>
          </h1>

          <p className="text-gray-500 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
            {t('hero.subtitle')}
          </p>

          <HeroUpload />

          <p className="mt-5 text-sm text-gray-400">
            {t('hero.lookingFor')}{' '}
            <a href="#tools" className="text-blue-600 hover:underline font-medium">
              {t('hero.browseAll')}
            </a>
          </p>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-8 text-xs text-gray-400">
            {trustItems.map(({ d, label }) => (
              <span key={label} className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={d} />
                </svg>
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* AI capabilities */}
      <section className="border-y border-gray-100 bg-gray-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest mr-2">
              {t('ai.can')}
            </span>
            {aiCapabilities.map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-1.5 bg-white border border-gray-200 text-gray-700 text-xs font-medium px-3 py-2 rounded-full">
                <svg className="w-3.5 h-3.5 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                </svg>
                {label}
              </div>
            ))}
            <Link
              href="/tools/pdf-bewerken"
              className="flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold px-3 py-2 rounded-full transition-colors"
            >
              {t('ai.openEditor')}
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Tools grid */}
      <section id="tools" className="max-w-6xl mx-auto px-4 py-16 space-y-10">
        <div className="text-center mb-2">
          <h2 className="text-xl font-bold text-gray-900">{t('tools.more')}</h2>
          <p className="text-gray-400 text-sm mt-1">{t('tools.classic')}</p>
        </div>

        {categories.map((cat) => (
          <div key={cat.key}>
            <p className={`text-[11px] font-bold uppercase tracking-widest mb-4 ${cat.color}`}>
              {cat.label}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {cat.tools.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group flex items-center gap-3 bg-white border border-gray-100 rounded-xl p-4 hover:shadow-sm hover:border-gray-200 hover:-translate-y-px transition-all duration-150"
                >
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${cat.iconBg}`}>
                    <Icon d={tool.icon} className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight truncate">
                        {tool.title}
                      </p>
                      {'badge' in tool && tool.badge && (
                        <span className="shrink-0 text-[10px] font-bold bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded-full">
                          {tool.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5 leading-tight truncate">{tool.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}

        {/* AI Summarizer card */}
        <Link
          href="/tools/pdf-samenvatten"
          className="group flex items-center gap-4 bg-gradient-to-r from-teal-50 to-white border border-teal-100 rounded-2xl p-5 hover:shadow-sm hover:border-teal-200 transition-all duration-150"
        >
          <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center shrink-0">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-semibold text-gray-900 group-hover:text-teal-700 transition-colors">{t('tool.aiSummarizer')}</p>
              <span className="text-[10px] font-bold bg-teal-100 text-teal-700 px-1.5 py-0.5 rounded-full">AI</span>
            </div>
            <p className="text-sm text-gray-500 mt-0.5">{t('tool.aiSummarizerDesc')}</p>
          </div>
          <svg className="w-4 h-4 text-teal-400 shrink-0 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </section>

      {/* Pricing */}
      <section className="bg-gray-50 border-t border-gray-100 py-16 px-4" id="pricing">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('pricing.title')}</h2>
            <p className="text-gray-500 text-sm">{t('pricing.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Free */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-3">{t('pricing.free')}</p>
              <div className="text-3xl font-bold text-gray-900 mb-1">&euro;0</div>
              <p className="text-sm text-gray-400 mb-6">{t('pricing.freePerDay')}</p>
              <ul className="space-y-2 text-sm text-gray-600">
                {[t('pricing.allTools'), t('pricing.filesDeleted'), t('pricing.noSignup')].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Credits */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-3">{t('pricing.credits')}</p>
              <div className="text-3xl font-bold text-gray-900 mb-1">&euro;4,99</div>
              <p className="text-sm text-gray-400 mb-6">{t('pricing.creditsDesc')}</p>
              <ul className="space-y-2 text-sm text-gray-600">
                {[t('pricing.5conversions'), t('pricing.allTools'), t('pricing.noSubscription')].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Monthly */}
            <div className="bg-gray-900 rounded-2xl p-6 relative">
              <span className="absolute top-4 right-4 bg-white/10 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {t('pricing.bestValue')}
              </span>
              <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-3">{t('pricing.monthly')}</p>
              <div className="text-3xl font-bold text-white mb-1">&euro;7,99</div>
              <p className="text-sm text-gray-400 mb-6">{t('pricing.perMonth')}</p>
              <ul className="space-y-2 text-sm text-gray-300">
                {[t('pricing.unlimited'), t('pricing.allTools'), t('pricing.priority'), t('pricing.cancelAnytime')].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-teal-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Uitleg / explainer */}
      <section className="max-w-3xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('home.about.title')}</h2>
        <p className="text-gray-600 leading-relaxed mb-4">{t('home.about.p1')}</p>
        <p className="text-gray-600 leading-relaxed">{t('home.about.p2')}</p>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 pb-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('home.faq.title')}</h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group border border-gray-200 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center gap-4">
                {f.q}
                <span className="text-gray-400 text-xl leading-none group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-gray-600 mt-3 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Zakelijk strip */}
      <section className="px-4 py-12 bg-gray-50 border-t border-gray-100">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-xl font-bold mb-2">Zakelijk gebruiken?</h2>
          <p className="text-gray-600 text-sm mb-5">
            Voor administratiekantoren, accountants, scholen en meer: team-accounts met facturatie op bedrijfsnaam en AVG-afspraken.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/zakelijk" className="bg-teal-600 text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-teal-700">
              VorzaPDF voor organisaties
            </Link>
            <Link href="/voor-accountants" className="border border-gray-300 font-semibold px-5 py-2.5 rounded-lg hover:bg-white">
              Voor accountants
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

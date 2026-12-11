'use client'

import { useLanguage } from '@/lib/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-gray-50 border-t mt-20 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {t('footer.copyright')}</p>
          <div className="flex gap-6 flex-wrap justify-center">
            <a href="/zakelijk" className="hover:text-gray-800">Zakelijk</a>
            <a href="/blog" className="hover:text-gray-800">Blog</a>
            <a href="/verwerkersovereenkomst" className="hover:text-gray-800">Verwerkersovereenkomst</a>
            <a href="/privacy" className="hover:text-gray-800">{t('footer.privacy')}</a>
            <a href="/terms" className="hover:text-gray-800">{t('footer.terms')}</a>
          </div>
        </div>
        <p className="text-center text-xs text-gray-400 mt-6">
          {t('footer.productOf')}{' '}
          <a
            href="https://www.vorzaiq.com/producten"
            target="_blank"
            rel="noopener"
            className="hover:text-gray-700 underline"
          >
            VorzaIQ
          </a>
        </p>
      </div>
    </footer>
  )
}

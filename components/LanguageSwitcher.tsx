'use client'

import { useI18n } from '@/lib/i18n'

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useI18n()

  return (
    <div className="flex items-center gap-2 bg-white dark:bg-gray-800 rounded-lg shadow-md p-2">
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
          language === 'en'
            ? 'bg-primary-600 text-white'
            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
        }`}
      >
        {t('language.en')}
      </button>
      <button
        onClick={() => setLanguage('uk')}
        className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
          language === 'uk'
            ? 'bg-primary-600 text-white'
            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
        }`}
      >
        {t('language.uk')}
      </button>
    </div>
  )
}

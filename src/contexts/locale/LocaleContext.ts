import { createContext } from 'react'
import type { Locale } from '../../i18n/localeStorage.ts'

export type Translate = (key: string, vars?: Record<string, string | number>) => string

export type LocaleValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Translate
}

export const LocaleContext = createContext<LocaleValue | null>(null)

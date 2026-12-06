import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { readLocale, writeLocale, type Locale } from '../../i18n/localeStorage.ts'
import { translate } from '../../i18n/messages.ts'
import { LocaleContext } from './LocaleContext.ts'

export const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState(readLocale)

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    writeLocale(next)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const t = useCallback((key: string, vars?: Record<string, string | number>) => translate(locale, key, vars), [locale])
  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

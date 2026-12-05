import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { translate } from './messages.js'
import { readLocale, writeLocale } from './localeStorage.js'

const LocaleContext = createContext(null)

export const LocaleProvider = ({ children }) => {
  const [locale, setLocaleState] = useState(readLocale)

  const setLocale = useCallback((next) => {
    setLocaleState(next)
    writeLocale(next)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const t = useCallback((key, vars) => translate(locale, key, vars), [locale])
  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export const useI18n = () => {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useI18n must be used within LocaleProvider')
  return context
}

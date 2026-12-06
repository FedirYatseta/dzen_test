import { useCallback, useEffect, useMemo, useState } from 'react'
import { readLocale, writeLocale } from '../../i18n/localeStorage.js'
import { translate } from '../../i18n/messages.js'
import { LocaleContext } from './LocaleContext.js'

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

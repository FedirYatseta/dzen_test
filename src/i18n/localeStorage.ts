const LOCALE_KEY = 'inventory.locale'
const locales = ['ru', 'uk', 'en'] as const

export type Locale = (typeof locales)[number]

const isLocale = (value: string | null): value is Locale =>
  locales.includes(value as Locale)

export const readLocale = (): Locale => {
  try {
    const locale = localStorage.getItem(LOCALE_KEY)
    return isLocale(locale) ? locale : 'ru'
  } catch {
    return 'ru'
  }
}

export const writeLocale = (locale: Locale) => {
  try {
    localStorage.setItem(LOCALE_KEY, locale)
  } catch {
    // Storage is unavailable in some private browser modes.
  }
}

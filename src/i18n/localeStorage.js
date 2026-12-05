const LOCALE_KEY = 'inventory.locale'
const locales = ['ru', 'uk', 'en']

export const readLocale = () => {
  try {
    const locale = localStorage.getItem(LOCALE_KEY)
    return locales.includes(locale) ? locale : 'ru'
  } catch {
    return 'ru'
  }
}

export const writeLocale = (locale) => {
  try {
    localStorage.setItem(LOCALE_KEY, locale)
  } catch {
    // Storage is unavailable in some private browser modes.
  }
}

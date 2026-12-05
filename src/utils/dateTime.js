import { monthName, weekdayName } from '../i18n/calendar.js'

const pad = (value) => String(value).padStart(2, '0')

export const formatClock = (date, locale = 'ru') => ({
  weekday: weekdayName(locale, date.getDay()),
  date: `${pad(date.getDate())} ${monthName(locale, date.getMonth())}, ${date.getFullYear()}`,
  time: `${pad(date.getHours())}:${pad(date.getMinutes())}`,
})

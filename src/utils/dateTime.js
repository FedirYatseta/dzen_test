const pad = (value) => String(value).padStart(2, '0')

const WEEKDAYS = [
  'Воскресенье',
  'Понедельник',
  'Вторник',
  'Среда',
  'Четверг',
  'Пятница',
  'Суббота',
]

const MONTHS_SHORT = [
  'Янв',
  'Фев',
  'Мар',
  'Апр',
  'Май',
  'Июн',
  'Июл',
  'Авг',
  'Сен',
  'Окт',
  'Ноя',
  'Дек',
]

export const formatClock = (date) => ({
  weekday: WEEKDAYS[date.getDay()],
  date: `${pad(date.getDate())} ${MONTHS_SHORT[date.getMonth()]}, ${date.getFullYear()}`,
  time: `${pad(date.getHours())}:${pad(date.getMinutes())}`,
})

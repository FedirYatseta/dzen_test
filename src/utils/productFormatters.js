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

const splitDate = (value) => {
  const [year, month, day] = value.slice(0, 10).split('-')
  return { year, month, day }
}

export const formatDate = (date) => {
  const { year, month, day } = splitDate(date)
  return `${day} / ${month} / ${year}`
}

export const formatLongDate = (value) => {
  const { year, month, day } = splitDate(value)
  return `${day} / ${MONTHS_SHORT[Number(month) - 1]} / ${year}`
}

export const formatShortDate = (value) => {
  const { month, day } = splitDate(value)
  return `${day} / ${month}`
}

const groupDigits = (value, fractionDigits) => {
  const [whole, fraction] = Number(value).toFixed(fractionDigits).split('.')
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return fractionDigits ? `${grouped}.${fraction}` : grouped
}

export const formatUsdAmount = (value) => `${groupDigits(value, 0)} $`

export const formatUahAmount = (value) => `${groupDigits(value, 2)} грн`

export const getDefaultPrice = ({ price }) =>
  price.find(({ isDefault }) => isDefault) ?? price[0]

export const getUsdPrice = ({ price }) =>
  price.find(({ symbol }) => symbol === 'USD') ?? price[0]

export const sumPrices = (products, symbol) =>
  products.reduce((total, product) => {
    const price = product.price.find((item) => item.symbol === symbol)
    return total + (price?.value ?? 0)
  }, 0)

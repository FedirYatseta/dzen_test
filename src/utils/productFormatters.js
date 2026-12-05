import { monthName } from '../i18n/calendar.js'

const splitDate = (value) => {
  const [year, month, day] = value.slice(0, 10).split('-')
  return { year, month, day }
}

export const formatDate = (date) => {
  const { year, month, day } = splitDate(date)
  return `${day} / ${month} / ${year}`
}

export const formatLongDate = (value, locale = 'ru') => {
  const { year, month, day } = splitDate(value)
  return `${day} / ${monthName(locale, Number(month) - 1)} / ${year}`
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

export const orderTotals = (orders, products, symbol) =>
  orders.map((order) => ({
    id: order.id,
    title: order.title,
    total: sumPrices(
      products.filter((product) => product.order === order.id),
      symbol,
    ),
  }))

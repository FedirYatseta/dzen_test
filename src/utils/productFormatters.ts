import { monthName } from '../i18n/calendar.ts'
import type { Order, Price, Product } from '../types/catalog.ts'

const splitDate = (value: string) => {
  const [year, month, day] = value.slice(0, 10).split('-')
  return { year, month, day }
}

export const formatDate = (date: string) => {
  const { year, month, day } = splitDate(date)
  return `${day} / ${month} / ${year}`
}

export const formatLongDate = (value: string, locale = 'ru') => {
  const { year, month, day } = splitDate(value)
  return `${day} / ${monthName(locale, Number(month) - 1)} / ${year}`
}

export const formatShortDate = (value: string) => {
  const { month, day } = splitDate(value)
  return `${day} / ${month}`
}

const groupDigits = (value: number, fractionDigits: number) => {
  const [whole, fraction] = Number(value).toFixed(fractionDigits).split('.')
  const grouped = (whole ?? '').replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return fractionDigits ? `${grouped}.${fraction}` : grouped
}

type Priced = {
  price: Price[]
}

export const formatUsdAmount = (value: number) => `${groupDigits(value, 0)} $`

export const formatUahAmount = (value: number) => `${groupDigits(value, 2)} грн`

export const getDefaultPrice = ({ price }: { price: Price[] }) =>
  price.find(({ isDefault }) => isDefault) ?? price[0]

export const getUsdPrice = ({ price }: { price: Price[] }) =>
  price.find(({ symbol }) => symbol === 'USD') ?? price[0]

export const sumPrices = (products: Priced[], symbol: string) =>
  products.reduce((total, product) => {
    const price = product.price.find((item) => item.symbol === symbol)
    return total + (price?.value ?? 0)
  }, 0)

export const orderTotals = (
  orders: Pick<Order, 'id' | 'title'>[],
  products: (Priced & Pick<Product, 'order'>)[],
  symbol: string,
) =>
  orders.map((order) => ({
    id: order.id,
    title: order.title,
    total: sumPrices(
      products.filter((product) => product.order === order.id),
      symbol,
    ),
  }))

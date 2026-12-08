import { describe, expect, it } from 'vitest'
import {
  formatDate,
  formatLongDate,
  formatShortDate,
  formatUahAmount,
  formatUsdAmount,
  orderTotals,
  sumPrices,
} from './productFormatters.ts'

const createdAt = '2017-06-29 12:09:33'

const price = (usd: number, uah: number) => [
  { value: usd, symbol: 'USD', isDefault: 0 },
  { value: uah, symbol: 'UAH', isDefault: 1 },
]

describe('order dates', () => {
  it('shows the creation date as day, month number and year', () => {
    expect(formatDate(createdAt)).toBe('29 / 06 / 2017')
  })

  it('shows the long date with a Russian month name', () => {
    expect(formatLongDate(createdAt)).toBe('29 / Июн / 2017')
    expect(formatLongDate(createdAt, 'uk')).toBe('29 / Чер / 2017')
    expect(formatLongDate(createdAt, 'en')).toBe('29 / Jun / 2017')
  })

  it('shows the short date as day and month', () => {
    expect(formatShortDate(createdAt)).toBe('29 / 06')
  })
})

describe('order totals', () => {
  const products = [
    { price: price(100, 2600) },
    { price: price(200, 5200) },
    { price: [{ value: 50, symbol: 'USD', isDefault: 0 }] },
  ]

  it('sums product prices in each currency', () => {
    expect(sumPrices(products, 'USD')).toBe(350)
    expect(sumPrices(products, 'UAH')).toBe(7800)
  })

  it('formats the dollar sum without cents and the hryvnia sum with cents', () => {
    expect(formatUsdAmount(sumPrices(products, 'USD'))).toBe('350 $')
    expect(formatUahAmount(sumPrices(products, 'UAH'))).toBe('7 800.00 грн')
  })

  it('groups thousands in both currencies', () => {
    expect(formatUsdAmount(13000)).toBe('13 000 $')
    expect(formatUahAmount(1000.5)).toBe('1 000.50 грн')
  })

  it('totals each order in the selected currency', () => {
    const orders = [
      { id: 1, title: 'Order 1' },
      { id: 2, title: 'Order 2' },
    ]
    const catalog = [
      { order: 1, price: price(100, 2600) },
      { order: 1, price: price(200, 5200) },
      { order: 2, price: price(50, 1300) },
    ]

    expect(orderTotals(orders, catalog, 'USD')).toEqual([
      { id: 1, title: 'Order 1', total: 300 },
      { id: 2, title: 'Order 2', total: 50 },
    ])
  })
})

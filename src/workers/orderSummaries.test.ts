import { describe, expect, it } from 'vitest'
import { summarizeOrders } from './orderSummaries.ts'

describe('order summaries', () => {
  it('counts products and totals both currencies for each order', () => {
    const summaries = summarizeOrders(
      [
        { id: 1, title: 'Order 1' },
        { id: 2, title: 'Order 2' },
      ],
      [
        { order: 1, price: [{ value: 100, symbol: 'USD', isDefault: 0 }, { value: 2600, symbol: 'UAH', isDefault: 1 }] },
        { order: 1, price: [{ value: 200, symbol: 'USD', isDefault: 0 }, { value: 5200, symbol: 'UAH', isDefault: 1 }] },
        { order: 2, price: [{ value: 50, symbol: 'USD', isDefault: 0 }, { value: 1300, symbol: 'UAH', isDefault: 1 }] },
      ],
    )

    expect(summaries).toEqual([
      { id: 1, title: 'Order 1', count: 2, usd: 300, uah: 7800 },
      { id: 2, title: 'Order 2', count: 1, usd: 50, uah: 1300 },
    ])
  })
})

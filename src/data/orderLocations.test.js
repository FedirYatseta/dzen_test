import { describe, expect, it } from 'vitest'
import { pinsForOrders } from './orderLocations.js'

describe('pinsForOrders', () => {
  const orders = [
    { id: 1, title: 'Order 1' },
    { id: 2, title: 'Order 2' },
    { id: 4, title: 'Order 4' },
  ]

  it('keeps a pin only for an order that has a location', () => {
    expect(pinsForOrders(orders).map((pin) => pin.id)).toEqual([1, 2])
  })
})

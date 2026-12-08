import { describe, expect, it } from 'vitest'
import { executeOrderProducts } from './orderProducts.js'

const query = `
  query OrderProducts($orderId: Int!) {
    orderProducts(orderId: $orderId) {
      title
      serialNumber
      isNew
    }
  }
`

describe('order products query', () => {
  it('returns only the title, serial number and new flag for one order', async () => {
    const result = await executeOrderProducts(query, { orderId: 1 })

    expect(result.errors).toBeUndefined()
    expect(result.data.orderProducts).toHaveLength(3)
    expect(Object.keys(result.data.orderProducts[0]).sort()).toEqual([
      'isNew',
      'serialNumber',
      'title',
    ])
  })

  it('rejects a field the open order does not ask for', async () => {
    const result = await executeOrderProducts(`
      query {
        orderProducts(orderId: 1) {
          title
          price
        }
      }
    `)

    expect(result.data).toBeUndefined()
    expect(result.errors?.[0].message).toMatch(/price/)
  })

  it('returns an empty list when the order has no products', async () => {
    const result = await executeOrderProducts(query, { orderId: 99 })

    expect(result.errors).toBeUndefined()
    expect(result.data.orderProducts).toEqual([])
  })
})

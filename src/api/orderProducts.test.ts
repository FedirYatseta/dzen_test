import { describe, expect, it } from 'vitest'
import { orderProductsQuery } from './orderProducts.ts'

describe('order products query', () => {
  it('asks only for the title, serial number and new flag', () => {
    expect(orderProductsQuery).toContain('title')
    expect(orderProductsQuery).toContain('serialNumber')
    expect(orderProductsQuery).toContain('isNew')
    expect(orderProductsQuery).not.toContain('price')
    expect(orderProductsQuery).not.toContain('specification')
  })
})

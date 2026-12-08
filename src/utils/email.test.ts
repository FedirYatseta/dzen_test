import { describe, expect, it } from 'vitest'
import { isEmail } from './email.ts'

describe('isEmail', () => {
  it('accepts a normal address and rejects a login without a domain', () => {
    expect(isEmail('admin@inventory.test')).toBe(true)
    expect(isEmail(' admin@inventory.test ')).toBe(true)
    expect(isEmail('admin')).toBe(false)
    expect(isEmail('admin@inventory')).toBe(false)
    expect(isEmail('')).toBe(false)
  })
})

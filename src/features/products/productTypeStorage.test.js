import { afterEach, describe, expect, it } from 'vitest'
import { readProductType, writeProductType } from './productTypeStorage.js'

const memoryStorage = () => {
  const items = new Map()
  return {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, value),
    removeItem: (key) => items.delete(key),
  }
}

describe('product type storage', () => {
  afterEach(() => {
    delete globalThis.localStorage
  })

  it('remembers the selected product type', () => {
    globalThis.localStorage = memoryStorage()

    writeProductType('Monitors')

    expect(readProductType()).toBe('Monitors')
  })

  it('clears the stored type when all products are shown', () => {
    globalThis.localStorage = memoryStorage()
    writeProductType('Monitors')

    writeProductType('')

    expect(readProductType()).toBe('')
  })

  it('returns an empty type when storage is unavailable', () => {
    globalThis.localStorage = {
      getItem: () => {
        throw new Error('denied')
      },
      setItem: () => {
        throw new Error('denied')
      },
      removeItem: () => {
        throw new Error('denied')
      },
    }

    expect(() => writeProductType('Monitors')).not.toThrow()
    expect(readProductType()).toBe('')
  })
})

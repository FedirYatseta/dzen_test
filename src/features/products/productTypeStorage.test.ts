import { afterEach, describe, expect, it } from 'vitest'
import { readProductType, writeProductType } from './productTypeStorage.ts'

const memoryStorage = (): Storage => {
  const items = new Map<string, string>()
  return {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => {
      items.set(key, value)
    },
    removeItem: (key) => {
      items.delete(key)
    },
    clear: () => {
      items.clear()
    },
    key: (index) => [...items.keys()][index] ?? null,
    get length() {
      return items.size
    },
  }
}

describe('product type storage', () => {
  afterEach(() => {
    globalThis.localStorage = undefined as unknown as Storage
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
      clear: () => {
        throw new Error('denied')
      },
      key: () => {
        throw new Error('denied')
      },
      length: 0,
    }

    expect(() => writeProductType('Monitors')).not.toThrow()
    expect(readProductType()).toBe('')
  })
})

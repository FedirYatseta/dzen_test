import { afterEach, describe, expect, it } from 'vitest'
import { readLocale, writeLocale } from './localeStorage.ts'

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

describe('locale storage', () => {
  afterEach(() => {
    globalThis.localStorage = undefined as unknown as Storage
  })

  it('remembers a supported language and falls back to Russian', () => {
    globalThis.localStorage = memoryStorage()

    expect(readLocale()).toBe('ru')

    writeLocale('en')

    expect(readLocale()).toBe('en')
  })

  it('ignores an unknown stored value', () => {
    globalThis.localStorage = memoryStorage()
    localStorage.setItem('inventory.locale', 'de')

    expect(readLocale()).toBe('ru')
  })
})

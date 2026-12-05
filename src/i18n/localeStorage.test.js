import { afterEach, describe, expect, it } from 'vitest'
import { readLocale, writeLocale } from './localeStorage.js'

const memoryStorage = () => {
  const items = new Map()
  return {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, value),
  }
}

describe('locale storage', () => {
  afterEach(() => {
    delete globalThis.localStorage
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

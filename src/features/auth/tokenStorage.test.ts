import { afterEach, describe, expect, it } from 'vitest'
import { clearToken, readToken, writeToken } from './tokenStorage.ts'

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

describe('token storage', () => {
  afterEach(() => {
    globalThis.localStorage = undefined as unknown as Storage
  })

  it('remembers a token until it is cleared', () => {
    globalThis.localStorage = memoryStorage()

    expect(readToken()).toBeNull()

    writeToken('signed-token')

    expect(readToken()).toBe('signed-token')

    clearToken()

    expect(readToken()).toBeNull()
  })
})

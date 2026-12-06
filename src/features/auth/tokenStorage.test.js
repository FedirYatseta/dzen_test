import { afterEach, describe, expect, it } from 'vitest'
import { clearToken, readToken, writeToken } from './tokenStorage.js'

const memoryStorage = () => {
  const items = new Map()
  return {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, value),
    removeItem: (key) => items.delete(key),
  }
}

describe('token storage', () => {
  afterEach(() => {
    delete globalThis.localStorage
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

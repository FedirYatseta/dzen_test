import { describe, expect, it } from 'vitest'
import { publish, subscribe } from './bus.ts'

describe('app events', () => {
  it('delivers a payload until the listener unsubscribes', () => {
    const seen: number[] = []
    const unsubscribe = subscribe('order:deleted', ({ id }) => {
      seen.push(id)
    })

    publish('order:deleted', { id: 4 })
    unsubscribe()
    publish('order:deleted', { id: 5 })

    expect(seen).toEqual([4])
  })

  it('notifies every listener that the session ended', () => {
    let first = 0
    let second = 0
    const stopFirst = subscribe('auth:unauthorized', () => {
      first += 1
    })
    const stopSecond = subscribe('auth:unauthorized', () => {
      second += 1
    })

    publish('auth:unauthorized')
    stopFirst()
    stopSecond()

    expect(first).toBe(1)
    expect(second).toBe(1)
  })
})

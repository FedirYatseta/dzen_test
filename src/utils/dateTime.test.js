import { describe, expect, it } from 'vitest'
import { formatClock } from './dateTime.js'

describe('formatClock', () => {
  it('shows the Russian weekday, short date and hours with minutes', () => {
    const clock = formatClock(new Date(2026, 11, 4, 17, 9))

    expect(clock).toEqual({
      weekday: 'Пятница',
      date: '04 Дек, 2026',
      time: '17:09',
    })
  })

  it('shows the Ukrainian weekday and month when that language is selected', () => {
    const clock = formatClock(new Date(2026, 11, 4, 17, 9), 'uk')

    expect(clock.weekday).toBe('П’ятниця')
    expect(clock.date).toBe('04 Гру, 2026')
  })

  it('shows the English weekday and month when that language is selected', () => {
    const clock = formatClock(new Date(2026, 11, 4, 17, 9), 'en')

    expect(clock.weekday).toBe('Friday')
    expect(clock.date).toBe('04 Dec, 2026')
  })
})

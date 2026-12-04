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
})

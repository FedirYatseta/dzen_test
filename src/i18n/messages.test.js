import { describe, expect, it } from 'vitest'
import { productCountWord, translate, typeLabel } from './messages.js'

describe('translate', () => {
  it('returns the Russian string by default and the Ukrainian one when asked', () => {
    expect(translate('ru', 'orders.title')).toBe('Приходы')
    expect(translate('uk', 'orders.title')).toBe('Приходи')
    expect(translate('en', 'orders.title')).toBe('Orders')
  })

  it('fills named placeholders', () => {
    expect(translate('uk', 'orders.open', { title: 'Order 1' })).toBe('Відкрити прихід: Order 1')
  })
})

describe('product count words', () => {
  it('uses the Slavic plural forms', () => {
    expect(productCountWord(1, 'ru')).toBe('Продукт')
    expect(productCountWord(2, 'ru')).toBe('Продукта')
    expect(productCountWord(5, 'ru')).toBe('Продуктов')
    expect(productCountWord(11, 'uk')).toBe('Продуктів')
    expect(productCountWord(22, 'uk')).toBe('Продукти')
    expect(productCountWord(1, 'en')).toBe('Product')
    expect(productCountWord(5, 'en')).toBe('Products')
  })
})

describe('type labels', () => {
  it('translates known product types and keeps unknown ones', () => {
    expect(typeLabel('uk', 'Monitors')).toBe('Монітори')
    expect(typeLabel('ru', 'Printers')).toBe('Printers')
  })
})

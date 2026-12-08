/**
 * @vitest-environment jsdom
 */
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { afterEach, describe, expect, it } from 'vitest'
import { store } from '../../app/store.ts'
import { LocaleProvider } from '../../contexts/locale/index.ts'
import { products } from '../../data/products.ts'
import { productsLoaded } from '../../features/products/productsSlice.ts'
import ProductsPage from './ProductsPage.tsx'

const renderProducts = () => {
  store.dispatch(productsLoaded(products))
  render(
    <Provider store={store}>
      <LocaleProvider>
        <ProductsPage />
      </LocaleProvider>
    </Provider>,
  )
}

describe('product type filter', () => {
  afterEach(() => {
    cleanup()
    localStorage.clear()
    store.dispatch(productsLoaded([]))
  })

  it('keeps only the products of the chosen type', async () => {
    const user = userEvent.setup()
    renderProducts()

    expect(screen.getByRole('heading', { name: 'Продукты / 6' })).toBeTruthy()

    await user.selectOptions(screen.getByRole('combobox', { name: 'Тип' }), 'Laptops')

    expect(screen.getByRole('heading', { name: 'Продукты / 1' })).toBeTruthy()
    expect(screen.getByText('Lenovo ThinkPad T14')).toBeTruthy()
    expect(screen.queryByText('Dell UltraSharp U2412M')).toBeNull()
    expect(localStorage.getItem('inventory.productType')).toBe('Laptops')

    await user.selectOptions(screen.getByRole('combobox', { name: 'Тип' }), '')

    expect(screen.getByRole('heading', { name: 'Продукты / 6' })).toBeTruthy()
    expect(screen.getByText('Dell UltraSharp U2412M')).toBeTruthy()
  })
})

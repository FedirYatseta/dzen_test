/**
 * @vitest-environment jsdom
 */
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { store } from '../../app/store.ts'
import { LocaleProvider } from '../../contexts/locale/index.ts'
import { orders } from '../../data/orders.ts'
import { products } from '../../data/products.ts'
import { ordersLoaded } from '../../features/orders/ordersSlice.ts'
import { productsLoaded } from '../../features/products/productsSlice.ts'
import OrdersPage from './OrdersPage.tsx'

const requests = vi.hoisted(() => ({
  post: vi.fn(async (_url: string, body?: { variables?: { orderId?: number } }) => ({
    data: {
      data: {
        orderProducts: body?.variables?.orderId === 1
          ? [{ title: 'Product 1', serialNumber: 1234, isNew: 1 }]
          : [],
      },
    },
  })),
  delete: vi.fn(async () => ({ status: 204 })),
}))

vi.mock('../../api/client.ts', () => ({
  api: {
    post: requests.post,
    delete: requests.delete,
    get: vi.fn(),
  },
}))

vi.mock('../../workers/orderSummariesClient.ts', () => ({
  summarizeOrdersOffThread: async (
    nextOrders: { id: number, title: string }[],
    nextProducts: { order: number }[],
  ) => nextOrders.map((order) => ({
    id: order.id,
    title: order.title,
    count: nextProducts.filter((product) => product.order === order.id).length,
    usd: 0,
    uah: 0,
  })),
}))

const renderOrders = () => {
  store.dispatch(ordersLoaded(orders))
  store.dispatch(productsLoaded(products))
  render(
    <Provider store={store}>
      <LocaleProvider>
        <MemoryRouter initialEntries={['/orders']}>
          <Routes>
            <Route path="/orders/:orderId?" element={<OrdersPage />} />
          </Routes>
        </MemoryRouter>
      </LocaleProvider>
    </Provider>,
  )
}

describe('orders', () => {
  afterEach(() => {
    cleanup()
    requests.post.mockClear()
    requests.delete.mockClear()
    store.dispatch(ordersLoaded([]))
    store.dispatch(productsLoaded([]))
  })

  it('opens an order and shows the products returned for that order', async () => {
    const user = userEvent.setup()
    renderOrders()

    await user.click(screen.getByRole('button', { name: 'Открыть приход: Order 1' }))

    expect(await screen.findByText('SN-1234')).toBeTruthy()
    expect(requests.post).toHaveBeenCalled()

    const details = screen.getByRole('region', { name: 'Товары в приходе Order 1' })
    await user.click(within(details).getByRole('button', { name: 'Закрыть список товаров' }))

    expect(screen.queryByText('SN-1234')).toBeNull()
  })

  it('asks for confirmation and then removes that order', async () => {
    const user = userEvent.setup()
    renderOrders()
    const row = screen.getByRole('heading', { name: 'Order 3', level: 2 }).closest('article')
    if (!row) throw new Error('Order row is missing')

    await user.click(within(row).getByRole('button', { name: 'Удалить приход' }))
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('Lenovo ThinkPad T14')).toBeTruthy()

    await user.click(within(dialog).getByRole('button', { name: 'Удалить' }))

    expect(screen.queryByRole('heading', { name: 'Order 3', level: 2 })).toBeNull()
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(requests.delete).toHaveBeenCalledWith('/api/orders/3')
    expect(screen.getByRole('heading', { name: 'Order 1', level: 2 })).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Order 2', level: 2 })).toBeTruthy()
  })
})

import { configureStore } from '@reduxjs/toolkit'
import { describe, expect, it } from 'vitest'
import type { Product } from '../../types/catalog.ts'
import ordersReducer, { orderRemoved, ordersLoaded } from './ordersSlice.ts'
import productsReducer, {
  productsLoaded,
  productsRemovedByOrder,
} from '../products/productsSlice.ts'

const createStore = () =>
  configureStore({
    reducer: {
      orders: ordersReducer,
      products: productsReducer,
    },
  })

describe('order removal', () => {
  it('removes the order and only the products that belong to it', () => {
    const store = createStore()
    store.dispatch(ordersLoaded([
      { id: 1, title: 'Order 1', date: '' },
      { id: 2, title: 'Order 2', date: '' },
    ]))
    store.dispatch(productsLoaded([
      { id: 1, order: 1 },
      { id: 2, order: 2 },
      { id: 3, order: 1 },
    ] as Product[]))

    store.dispatch(orderRemoved(1))
    store.dispatch(productsRemovedByOrder(1))

    expect(store.getState().orders.items).toEqual([{ id: 2, title: 'Order 2', date: '' }])
    expect(store.getState().products.items).toEqual([{ id: 2, order: 2 }])
  })
})
import { configureStore } from '@reduxjs/toolkit'
import { describe, expect, it } from 'vitest'
import ordersReducer, { orderRemoved, ordersLoaded } from './ordersSlice.js'
import productsReducer, {
  productsLoaded,
  productsRemovedByOrder,
} from '../products/productsSlice.js'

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
      { id: 1, title: 'Order 1' },
      { id: 2, title: 'Order 2' },
    ]))
    store.dispatch(productsLoaded([
      { id: 1, order: 1 },
      { id: 2, order: 2 },
      { id: 3, order: 1 },
    ]))

    store.dispatch(orderRemoved(1))
    store.dispatch(productsRemovedByOrder(1))

    expect(store.getState().orders.items).toEqual([{ id: 2, title: 'Order 2' }])
    expect(store.getState().products.items).toEqual([{ id: 2, order: 2 }])
  })
})
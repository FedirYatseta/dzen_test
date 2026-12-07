import type { AppDispatch, RootState } from '../app/store.ts'
import { publish } from '../events/bus.ts'
import { catalogReady } from '../features/catalog/catalogSlice.ts'
import { summariesLoaded } from '../features/orders/orderSummariesSlice.ts'
import { orderRemoved, ordersLoaded } from '../features/orders/ordersSlice.ts'
import { productsLoaded, productsRemovedByOrder } from '../features/products/productsSlice.ts'
import type { Order, Product } from '../types/catalog.ts'
import { summarizeOrdersOffThread } from '../workers/orderSummariesClient.ts'
import { api } from './client.ts'

export const loadCatalog = () => async (dispatch: AppDispatch) => {
  try {
    const [orders, products] = await Promise.all([
      api.get<Order[]>('/api/orders'),
      api.get<Product[]>('/api/products'),
    ])

    const summaries = await summarizeOrdersOffThread(orders.data, products.data)
    dispatch(ordersLoaded(orders.data))
    dispatch(productsLoaded(products.data))
    dispatch(summariesLoaded(summaries))
  } finally {
    dispatch(catalogReady())
  }
}

export const deleteOrder = (id: number) => async (
  dispatch: AppDispatch,
  getState: () => RootState,
) => {
  await api.delete(`/api/orders/${id}`)
  dispatch(orderRemoved(id))
  dispatch(productsRemovedByOrder(id))
  const { orders, products } = getState()
  dispatch(summariesLoaded(await summarizeOrdersOffThread(orders.items, products.items)))
  publish('order:deleted', { id })
}

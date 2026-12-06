import type { AppDispatch } from '../app/store.ts'
import { catalogReady } from '../features/catalog/catalogSlice.ts'
import { orderRemoved, ordersLoaded } from '../features/orders/ordersSlice.ts'
import { productsLoaded, productsRemovedByOrder } from '../features/products/productsSlice.ts'
import type { Order, Product } from '../types/catalog.ts'
import { api } from './client.ts'

export const loadCatalog = () => async (dispatch: AppDispatch) => {
  try {
    const [orders, products] = await Promise.all([
      api.get<Order[]>('/api/orders'),
      api.get<Product[]>('/api/products'),
    ])

    dispatch(ordersLoaded(orders.data))
    dispatch(productsLoaded(products.data))
  } finally {
    dispatch(catalogReady())
  }
}

export const deleteOrder = (id: number) => async (dispatch: AppDispatch) => {
  await api.delete(`/api/orders/${id}`)
  dispatch(orderRemoved(id))
  dispatch(productsRemovedByOrder(id))
}

import { catalogReady } from '../features/catalog/catalogSlice.js'
import { ordersLoaded, orderRemoved } from '../features/orders/ordersSlice.js'
import { productsLoaded, productsRemovedByOrder } from '../features/products/productsSlice.js'
import { api } from './client.js'

export const loadCatalog = () => async (dispatch) => {
  try {
    const [orders, products] = await Promise.all([
      api.get('/api/orders'),
      api.get('/api/products'),
    ])

    dispatch(ordersLoaded(orders.data))
    dispatch(productsLoaded(products.data))
  } finally {
    dispatch(catalogReady())
  }
}

export const deleteOrder = (id) => async (dispatch) => {
  await api.delete(`/api/orders/${id}`)
  dispatch(orderRemoved(id))
  dispatch(productsRemovedByOrder(id))
}

import { configureStore } from '@reduxjs/toolkit'
import catalogReducer from '../features/catalog/catalogSlice.js'
import ordersReducer from '../features/orders/ordersSlice.js'
import productsReducer from '../features/products/productsSlice.js'

export const store = configureStore({
  reducer: {
    catalog: catalogReducer,
    orders: ordersReducer,
    products: productsReducer,
  },
})

import { configureStore } from '@reduxjs/toolkit'
import ordersReducer from '../features/orders/ordersSlice.js'
import productsReducer from '../features/products/productsSlice.js'

export const store = configureStore({
  reducer: {
    orders: ordersReducer,
    products: productsReducer,
  },
})

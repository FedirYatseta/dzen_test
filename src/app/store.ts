import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import catalogReducer from '../features/catalog/catalogSlice.ts'
import orderSummariesReducer from '../features/orders/orderSummariesSlice.ts'
import ordersReducer from '../features/orders/ordersSlice.ts'
import productsReducer from '../features/products/productsSlice.ts'

export const store = configureStore({
  reducer: {
    catalog: catalogReducer,
    orders: ordersReducer,
    orderSummaries: orderSummariesReducer,
    products: productsReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()

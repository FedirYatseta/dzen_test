import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store.ts'
import type { Order } from '../../types/catalog.ts'

type OrdersState = {
  items: Order[]
}

const initialState: OrdersState = {
  items: [],
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    ordersLoaded(state, action: PayloadAction<Order[]>) {
      state.items = action.payload
    },
    orderRemoved(state, action: PayloadAction<number>) {
      state.items = state.items.filter((order) => order.id !== action.payload)
    },
  },
})

export const { ordersLoaded, orderRemoved } = ordersSlice.actions

export const selectOrders = (state: RootState) => state.orders.items

export default ordersSlice.reducer

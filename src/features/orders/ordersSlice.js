import { createSlice } from '@reduxjs/toolkit'
import { orders as initialOrders } from '../../data/orders.js'

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    items: initialOrders,
  },
  reducers: {
    orderRemoved(state, action) {
      state.items = state.items.filter((order) => order.id !== action.payload)
    },
  },
})

export const { orderRemoved } = ordersSlice.actions

export const selectOrders = (state) => state.orders.items

export default ordersSlice.reducer

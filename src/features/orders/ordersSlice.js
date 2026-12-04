import { createSlice } from '@reduxjs/toolkit'

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    items: [],
  },
  reducers: {
    ordersLoaded(state, action) {
      state.items = action.payload
    },
    orderRemoved(state, action) {
      state.items = state.items.filter((order) => order.id !== action.payload)
    },
  },
})

export const { ordersLoaded, orderRemoved } = ordersSlice.actions

export const selectOrders = (state) => state.orders.items

export default ordersSlice.reducer

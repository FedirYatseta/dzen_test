import { createSlice } from '@reduxjs/toolkit'
import { orders as initialOrders } from '../../data/orders.js'

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    items: initialOrders,
  },
  reducers: {},
})

export const selectOrders = (state) => state.orders.items

export default ordersSlice.reducer

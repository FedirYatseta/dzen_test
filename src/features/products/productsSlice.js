import { createSlice } from '@reduxjs/toolkit'
import { products as initialProducts } from '../../data/products.js'

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: initialProducts,
  },
  reducers: {
    productsRemovedByOrder(state, action) {
      state.items = state.items.filter((product) => product.order !== action.payload)
    },
  },
})

export const { productsRemovedByOrder } = productsSlice.actions

export const selectProducts = (state) => state.products.items

export default productsSlice.reducer

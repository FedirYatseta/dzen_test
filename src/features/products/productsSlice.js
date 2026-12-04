import { createSlice } from '@reduxjs/toolkit'
import { products as initialProducts } from '../../data/products.js'

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: initialProducts,
  },
  reducers: {},
})

export const selectProducts = (state) => state.products.items

export default productsSlice.reducer

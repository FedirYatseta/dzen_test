import { createSlice } from '@reduxjs/toolkit'

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
  },
  reducers: {
    productsLoaded(state, action) {
      state.items = action.payload
    },
    productsRemovedByOrder(state, action) {
      state.items = state.items.filter((product) => product.order !== action.payload)
    },
  },
})

export const { productsLoaded, productsRemovedByOrder } = productsSlice.actions

export const selectProducts = (state) => state.products.items

export default productsSlice.reducer

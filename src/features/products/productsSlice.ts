import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store.ts'
import type { Product } from '../../types/catalog.ts'

type ProductsState = {
  items: Product[]
}

const initialState: ProductsState = {
  items: [],
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    productsLoaded(state, action: PayloadAction<Product[]>) {
      state.items = action.payload
    },
    productsRemovedByOrder(state, action: PayloadAction<number>) {
      state.items = state.items.filter((product) => product.order !== action.payload)
    },
  },
})

export const { productsLoaded, productsRemovedByOrder } = productsSlice.actions

export const selectProducts = (state: RootState) => state.products.items

export default productsSlice.reducer

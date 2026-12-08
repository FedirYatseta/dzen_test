import { createSlice } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store.ts'

const catalogSlice = createSlice({
  name: 'catalog',
  initialState: {
    ready: false,
  },
  reducers: {
    catalogReady(state) {
      state.ready = true
    },
  },
})

export const { catalogReady } = catalogSlice.actions

export const selectCatalogReady = (state: RootState) => state.catalog.ready

export default catalogSlice.reducer

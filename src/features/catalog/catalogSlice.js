import { createSlice } from '@reduxjs/toolkit'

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

export const selectCatalogReady = (state) => state.catalog.ready

export default catalogSlice.reducer

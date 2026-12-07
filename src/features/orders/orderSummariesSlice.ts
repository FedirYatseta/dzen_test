import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store.ts'
import type { OrderSummary } from '../../workers/orderSummaries.ts'

type SummariesState = {
  items: OrderSummary[]
}

const initialState: SummariesState = {
  items: [],
}

const orderSummariesSlice = createSlice({
  name: 'orderSummaries',
  initialState,
  reducers: {
    summariesLoaded(state, action: PayloadAction<OrderSummary[]>) {
      state.items = action.payload
    },
  },
})

export const { summariesLoaded } = orderSummariesSlice.actions

export const selectOrderSummaries = (state: RootState) => state.orderSummaries.items

export default orderSummariesSlice.reducer

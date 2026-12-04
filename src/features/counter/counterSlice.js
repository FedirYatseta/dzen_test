import { createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'counter',
  initialState: 0,
  reducers: {
    decrement: (state) => state - 1,
    increment: (state) => state + 1,
    reset: () => 0,
  },
})

export const { decrement, increment, reset } = counterSlice.actions
export default counterSlice.reducer

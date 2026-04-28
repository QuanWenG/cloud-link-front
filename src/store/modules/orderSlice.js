import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import request from '@/api/request'

export const createOrder = createAsyncThunk('order/createOrder', async (payload) => {
  const { data } = await request.post('/orders', payload)
  return data
})

const orderSlice = createSlice({
  name: 'order',
  initialState: {
    current: null,
    submitting: false,
    success: false,
    error: '',
  },
  reducers: {
    resetOrderState: (state) => {
      state.current = null
      state.submitting = false
      state.success = false
      state.error = ''
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.submitting = true
        state.success = false
        state.error = ''
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.submitting = false
        state.success = true
        state.current = action.payload
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.submitting = false
        state.success = false
        state.error = action.error.message || '订单提交失败'
      })
  },
})

export const { resetOrderState } = orderSlice.actions
export default orderSlice.reducer

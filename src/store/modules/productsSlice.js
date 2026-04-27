import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import request from '@/api/request'

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  const { data } = await request.get('/products')
  return data
})

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    list: [],
    loading: false,
    error: '',
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = ''
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || '产品数据加载失败'
      })
  },
})

export default productsSlice.reducer

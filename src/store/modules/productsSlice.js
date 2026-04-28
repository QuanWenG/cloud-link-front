import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import request from '@/api/request'

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  const { data } = await request.get('/products')
  return data
})

export const fetchProductDetail = createAsyncThunk('products/fetchProductDetail', async (id) => {
  const { data } = await request.get(`/products/${id}`)
  return data
})

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    list: [],
    detail: null,
    detailLoading: false,
    loading: false,
    error: '',
    detailError: '',
  },
  reducers: {
    clearProductDetail: (state) => {
      state.detail = null
      state.detailLoading = false
      state.detailError = ''
    },
  },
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
      .addCase(fetchProductDetail.pending, (state) => {
        state.detailLoading = true
        state.detailError = ''
      })
      .addCase(fetchProductDetail.fulfilled, (state, action) => {
        state.detailLoading = false
        state.detail = action.payload
      })
      .addCase(fetchProductDetail.rejected, (state, action) => {
        state.detailLoading = false
        state.detailError = action.error.message || '产品详情加载失败'
      })
  },
})

export const { clearProductDetail } = productsSlice.actions
export default productsSlice.reducer

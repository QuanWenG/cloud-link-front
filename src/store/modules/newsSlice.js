import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import request from '@/api/request'

export const fetchNews = createAsyncThunk('news/fetchNews', async ({ page = 1, size = 5 } = {}) => {
  const { data } = await request.get('/news', {
    params: { page, size },
  })
  return data
})

const newsSlice = createSlice({
  name: 'news',
  initialState: {
    list: [],
    page: 1,
    size: 5,
    totalPages: 1,
    totalElements: 0,
    loading: false,
    error: '',
  },
  reducers: {
    setNewsPage(state, action) {
      state.page = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNews.pending, (state) => {
        state.loading = true
        state.error = ''
      })
      .addCase(fetchNews.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload.content
        state.page = action.payload.page
        state.size = action.payload.size
        state.totalPages = action.payload.totalPages || 1
        state.totalElements = action.payload.totalElements
      })
      .addCase(fetchNews.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || '新闻数据加载失败'
      })
  },
})

export const { setNewsPage } = newsSlice.actions
export default newsSlice.reducer

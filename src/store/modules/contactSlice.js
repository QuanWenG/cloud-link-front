import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import request from '@/api/request'

export const fetchContactInfo = createAsyncThunk('contact/fetchContactInfo', async () => {
  const { data } = await request.get('/contact/info')
  return data
})

export const submitContactMessage = createAsyncThunk('contact/submitContactMessage', async (form) => {
  const { data } = await request.post('/contact/messages', form)
  return data
})

const contactSlice = createSlice({
  name: 'contact',
  initialState: {
    info: [],
    loading: false,
    error: '',
    submitting: false,
    submitSuccess: false,
  },
  reducers: {
    resetSubmitState(state) {
      state.submitSuccess = false
      state.error = ''
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContactInfo.pending, (state) => {
        state.loading = true
        state.error = ''
      })
      .addCase(fetchContactInfo.fulfilled, (state, action) => {
        state.loading = false
        state.info = action.payload
      })
      .addCase(fetchContactInfo.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || '联系方式加载失败'
      })
      .addCase(submitContactMessage.pending, (state) => {
        state.submitting = true
        state.submitSuccess = false
        state.error = ''
      })
      .addCase(submitContactMessage.fulfilled, (state) => {
        state.submitting = false
        state.submitSuccess = true
      })
      .addCase(submitContactMessage.rejected, (state, action) => {
        state.submitting = false
        state.error = action.error.message || '留言提交失败'
      })
  },
})

export const { resetSubmitState } = contactSlice.actions
export default contactSlice.reducer

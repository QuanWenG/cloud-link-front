import { configureStore } from '@reduxjs/toolkit'
import productsReducer from './modules/productsSlice'
import newsReducer from './modules/newsSlice'
import contactReducer from './modules/contactSlice'

const store = configureStore({
  reducer: {
    products: productsReducer,
    news: newsReducer,
    contact: contactReducer,
  },
})

export default store

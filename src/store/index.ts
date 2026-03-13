import { configureStore } from '@reduxjs/toolkit'

import adminReducer from '@/store/slices/adminSlice'
import authReducer from '@/store/slices/authSlice'
import cartReducer from '@/store/slices/cartSlice'
import categoriesReducer from '@/store/slices/categoriesSlice'
import ordersReducer from '@/store/slices/ordersSlice'
import productsReducer from '@/store/slices/productsSlice'
import reviewsReducer from '@/store/slices/reviewsSlice'
import userReducer from '@/store/slices/userSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    products: productsReducer,
    categories: categoriesReducer,
    cart: cartReducer,
    orders: ordersReducer,
    reviews: reviewsReducer,
    admin: adminReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

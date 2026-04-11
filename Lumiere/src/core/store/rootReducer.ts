import { combineReducers } from '@reduxjs/toolkit'
import { authReducer } from '@/core/store/slices/authSlice'
import { cartReducer } from '@/core/store/slices/cartSlice'
import { uiReducer } from '@/core/store/slices/uiSlice'

export const rootReducer = combineReducers({
  auth: authReducer,
  cart: cartReducer,
  ui: uiReducer,
})

export type RootState = ReturnType<typeof rootReducer>

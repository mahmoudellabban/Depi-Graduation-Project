import { configureStore } from '@reduxjs/toolkit'
import { bindHttpAuthStore } from '@/core/config/axios'
import { rootReducer } from '@/core/store/rootReducer'

export const store = configureStore({
  reducer: rootReducer,
  devTools: import.meta.env.DEV,
})

bindHttpAuthStore(store)

export type AppStore = typeof store
export type AppDispatch = typeof store.dispatch
export type { RootState } from '@/core/store/rootReducer'


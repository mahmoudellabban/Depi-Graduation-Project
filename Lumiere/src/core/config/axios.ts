import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import type { Store } from '@reduxjs/toolkit'
import { apiBaseUrl } from '@/core/config/env'
import type { RootState } from '@/core/store/rootReducer'
import { logout } from '@/core/store/slices/authSlice'

export const http = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
})

type AppStore = Store<RootState>

let appStore: AppStore | null = null

export function bindHttpAuthStore(store: AppStore) {
  appStore = store
}

http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = appStore?.getState().auth.token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

http.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; error?: string }>) => {
    const status = error.response?.status
    const serverMessage = error.response?.data?.message ?? error.response?.data?.error

    if (status === 401) {
      appStore?.dispatch(logout())
    }

    return Promise.reject(
      new Error(serverMessage ?? error.message ?? 'Request failed'),
    )
  },
)

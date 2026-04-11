import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AuthUser } from '@/shared/types/auth.types'

export type AuthState = {
  token: string | null
  user: AuthUser | null
}

const AUTH_STORAGE_KEY = 'lumiere_auth_v1'

type PersistedAuth = {
  token: string
  user: AuthUser
}

function readPersistedAuth(): AuthState {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return { token: null, user: null }
    const parsed = JSON.parse(raw) as PersistedAuth
    if (!parsed?.token || !parsed?.user?.id) return { token: null, user: null }
    return { token: parsed.token, user: parsed.user }
  } catch {
    return { token: null, user: null }
  }
}

function writePersistedAuth(state: AuthState) {
  if (!state.token || !state.user) {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    return
  }
  const payload: PersistedAuth = { token: state.token, user: state.user }
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(payload))
}

const initialState: AuthState = readPersistedAuth()

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ token: string; user: AuthUser }>) => {
      state.token = action.payload.token
      state.user = action.payload.user
      writePersistedAuth(state)
    },
    updateUser: (state, action: PayloadAction<AuthUser>) => {
      state.user = action.payload
      writePersistedAuth(state)
    },
    logout: (state) => {
      state.token = null
      state.user = null
      writePersistedAuth(state)
    },
  },
})

export const { setCredentials, updateUser, logout } = authSlice.actions
export const authReducer = authSlice.reducer

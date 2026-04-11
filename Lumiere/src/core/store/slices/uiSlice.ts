import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type UiState = {
  adminSidebarCollapsed: boolean
  modals: Record<string, boolean>
}

const initialState: UiState = {
  adminSidebarCollapsed: false,
  modals: {},
}

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setAdminSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.adminSidebarCollapsed = action.payload
    },
    toggleAdminSidebar: (state) => {
      state.adminSidebarCollapsed = !state.adminSidebarCollapsed
    },
    openModal: (state, action: PayloadAction<string>) => {
      state.modals[action.payload] = true
    },
    closeModal: (state, action: PayloadAction<string>) => {
      state.modals[action.payload] = false
    },
    toggleModal: (state, action: PayloadAction<string>) => {
      const key = action.payload
      state.modals[key] = !state.modals[key]
    },
  },
})

export const {
  setAdminSidebarCollapsed,
  toggleAdminSidebar,
  openModal,
  closeModal,
  toggleModal,
} = uiSlice.actions
export const uiReducer = uiSlice.reducer

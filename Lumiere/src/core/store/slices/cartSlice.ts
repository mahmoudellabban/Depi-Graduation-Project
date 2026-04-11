import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { CartLine } from '@/shared/types/cart.types'

export type CartState = {
  items: CartLine[]
}

const CART_STORAGE_KEY = 'lumiere_cart_v1'

function readPersistedCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartLine[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writePersistedCart(items: CartLine[]) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
}

function calcSubtotal(items: CartLine[]) {
  return items.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0)
}

const initialState: CartState = {
  items: readPersistedCart(),
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCart: (state, action: PayloadAction<CartLine[]>) => {
      state.items = action.payload
      writePersistedCart(state.items)
    },
    upsertLine: (state, action: PayloadAction<CartLine>) => {
      const idx = state.items.findIndex((l) => l.variantId === action.payload.variantId)
      if (idx === -1) state.items.push(action.payload)
      else state.items[idx] = action.payload
      writePersistedCart(state.items)
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ variantId: string; quantity: number }>,
    ) => {
      const line = state.items.find((l) => l.variantId === action.payload.variantId)
      if (!line) return
      line.quantity = Math.max(0, action.payload.quantity)
      state.items = state.items.filter((l) => l.quantity > 0)
      writePersistedCart(state.items)
    },
    removeLine: (state, action: PayloadAction<{ variantId: string }>) => {
      state.items = state.items.filter((l) => l.variantId !== action.payload.variantId)
      writePersistedCart(state.items)
    },
    clearCart: (state) => {
      state.items = []
      writePersistedCart(state.items)
    },
  },
})

export const { setCart, upsertLine, updateQuantity, removeLine, clearCart } = cartSlice.actions
export const cartReducer = cartSlice.reducer

export const selectCartSubtotal = (state: { cart: CartState }) =>
  calcSubtotal(state.cart.items)

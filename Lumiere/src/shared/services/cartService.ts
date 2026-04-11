import { http } from '@/core/config/axios'
import type { CartLine } from '@/shared/types/cart.types'

export type ServerCartResponse = {
  items: CartLine[]
  subtotal?: number
}

export type AddCartItemRequest = {
  variantId: string
  quantity: number
}

export const cartService = {
  async getCart(): Promise<ServerCartResponse> {
    const { data } = await http.get<ServerCartResponse>('/cart')
    return data
  },

  async addItem(body: AddCartItemRequest): Promise<ServerCartResponse> {
    const { data } = await http.post<ServerCartResponse>('/cart/items', body)
    return data
  },

  async updateItemQuantity(cartItemId: string, quantity: number): Promise<ServerCartResponse> {
    const { data } = await http.put<ServerCartResponse>(`/cart/items/${cartItemId}`, { quantity })
    return data
  },

  async removeItem(cartItemId: string): Promise<ServerCartResponse> {
    const { data } = await http.delete<ServerCartResponse>(`/cart/items/${cartItemId}`)
    return data
  },
}

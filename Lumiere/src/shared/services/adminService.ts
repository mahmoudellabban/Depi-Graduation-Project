import { http } from '@/core/config/axios'
import type { PaginatedResponse } from '@/shared/types/api.types'
import type { Order } from '@/shared/types/order.types'
import type { Product } from '@/shared/types/product.types'

export const adminService = {
  async createProduct(body: unknown): Promise<Product> {
    const { data } = await http.post<Product>('/admin/products', body)
    return data
  },

  async updateProduct(productId: string, body: unknown): Promise<Product> {
    const { data } = await http.put<Product>(`/admin/products/${productId}`, body)
    return data
  },

  async deleteProduct(productId: string): Promise<void> {
    await http.delete(`/admin/products/${productId}`)
  },

  async updateVariantStock(variantId: string, stock: number): Promise<unknown> {
    const { data } = await http.put<unknown>(`/admin/variants/${variantId}/stock`, { stock })
    return data
  },

  async orders(params?: {
    page?: number
    pageSize?: number
    status?: string
  }): Promise<PaginatedResponse<Order>> {
    const { data } = await http.get<PaginatedResponse<Order>>('/admin/orders', { params })
    return data
  },

  async shipOrder(
    orderId: string,
    body: { partner?: string; trackingNumber?: string } = {},
  ): Promise<Order> {
    const { data } = await http.put<Order>(`/admin/orders/${orderId}/ship`, body)
    return data
  },
}

import { http } from '@/core/config/axios'
import type { PaginatedResponse } from '@/shared/types/api.types'
import type { Order } from '@/shared/types/order.types'

export type OrderTrackingStatus = {
  status?: string
  partner?: string
  trackingNumber?: string
  updatedAt?: string
}

export const orderService = {
  async list(params?: { page?: number; pageSize?: number }): Promise<PaginatedResponse<Order>> {
    const { data } = await http.get<PaginatedResponse<Order>>('/orders', { params })
    return data
  },

  async getById(orderId: string): Promise<Order> {
    const { data } = await http.get<Order>(`/orders/${orderId}`)
    return data
  },

  async getTracking(orderId: string): Promise<OrderTrackingStatus> {
    const { data } = await http.get<OrderTrackingStatus>(`/orders/${orderId}/tracking`)
    return data
  },

  async create(payload: { addressId: string; paymentMethodId?: string }): Promise<Order> {
    const { data } = await http.post<Order>('/orders', payload)
    return data
  },
}

import { http } from '@/core/config/axios'
import type { Order } from '@/shared/types/order.types'

export type AdminDashboardPayload = {
  revenue: number
  ordersTotal?: number
  lowStockAlerts: { productId: string; name: string; stock: number }[]
  topProducts: { productId: string; name: string; unitsSold: number }[]
}

export type CustomerDashboardPayload = {
  loyaltyPoints?: number
  recentOrders?: Order[]
  cartSummary?: { itemCount: number; subtotal?: number }
}

export const dashboardService = {
  async admin(): Promise<AdminDashboardPayload> {
    const { data } = await http.get<AdminDashboardPayload>('/dashboard/admin')
    return data
  },

  async customer(): Promise<CustomerDashboardPayload> {
    const { data } = await http.get<CustomerDashboardPayload>('/dashboard/customer')
    return data
  },
}

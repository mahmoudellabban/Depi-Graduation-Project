import type { ProductListParams } from '@/shared/types/product.types'

export const queryKeys = {
  products: {
    all: ['products'] as const,
    list: (params: ProductListParams | undefined) => ['products', 'list', params] as const,
    detail: (productId: string) => ['products', 'detail', productId] as const,
  },
  orders: {
    all: ['orders'] as const,
    list: (params: { page?: number; pageSize?: number } | undefined) =>
      ['orders', 'list', params] as const,
    detail: (orderId: string) => ['orders', 'detail', orderId] as const,
  },
  recommendations: {
    profile: ['recommendations', 'profile'] as const,
    similar: (productId: string) => ['recommendations', 'similar', productId] as const,
  },
  dashboard: {
    customer: ['dashboard', 'customer'] as const,
  },
  admin: {
    dashboard: ['dashboard', 'admin'] as const,
    analytics: ['admin', 'analytics'] as const,
    orders: (params: { page?: number; pageSize?: number; status?: string } | undefined) =>
      ['admin', 'orders', params] as const,
    products: (params: { page?: number; pageSize?: number; search?: string } | undefined) =>
      ['admin', 'products', params] as const,
  },
} as const

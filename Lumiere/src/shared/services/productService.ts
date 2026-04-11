import { http } from '@/core/config/axios'
import type { PaginatedResponse } from '@/shared/types/api.types'
import type { Product, ProductListParams } from '@/shared/types/product.types'

type ProductsApiPayload =
  | PaginatedResponse<Product>
  | { products: Product[]; total?: number; page?: number; pageSize?: number }

function normalizeProducts(payload: ProductsApiPayload, params?: ProductListParams) {
  if (Array.isArray((payload as PaginatedResponse<Product>).data)) {
    return payload as PaginatedResponse<Product>
  }

  const p = payload as {
    products: Product[]
    total?: number
    page?: number
    pageSize?: number
  }

  const page = p.page ?? params?.page ?? 1
  const pageSize = p.pageSize ?? params?.pageSize ?? p.products.length
  const total = p.total ?? p.products.length

  return {
    data: p.products,
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / Math.max(pageSize, 1))),
    },
  } satisfies PaginatedResponse<Product>
}

export const productService = {
  async list(params?: ProductListParams): Promise<PaginatedResponse<Product>> {
    const { data } = await http.get<ProductsApiPayload>('/products', { params })
    return normalizeProducts(data, params)
  },

  async getById(productId: string): Promise<Product> {
    const { data } = await http.get<Product>(`/products/${productId}`)
    return data
  },
}

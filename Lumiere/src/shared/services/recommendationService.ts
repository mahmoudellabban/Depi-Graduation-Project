import { http } from '@/core/config/axios'
import type { Product } from '@/shared/types/product.types'

function normalizeProfileRecommendations(payload: unknown): Product[] {
  if (Array.isArray(payload)) return payload as Product[]
  if (payload && typeof payload === 'object' && 'products' in payload) {
    const products = (payload as { products?: Product[] }).products
    return Array.isArray(products) ? products : []
  }
  return []
}

export const recommendationService = {
  async getByProfile(): Promise<Product[]> {
    const { data } = await http.get<unknown>('/recommendations/profile')
    return normalizeProfileRecommendations(data)
  },

  async getSimilarByProduct(productId: string): Promise<Product[]> {
    const { data } = await http.get<unknown>(`/recommendations/${productId}/similar`)
    if (Array.isArray(data)) return data as Product[]
    if (data && typeof data === 'object' && 'products' in data) {
      const products = (data as { products?: Product[] }).products
      return Array.isArray(products) ? products : []
    }
    return []
  },
}

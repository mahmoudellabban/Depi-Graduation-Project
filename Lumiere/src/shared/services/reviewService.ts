import { http } from '@/core/config/axios'
import type { CreateReviewRequest, ProductReviewsResponse, Review } from '@/shared/types/review.types'

export const reviewService = {
  async listByProduct(productId: string): Promise<ProductReviewsResponse> {
    const { data } = await http.get<ProductReviewsResponse | Review[]>(`/products/${productId}/reviews`)
    if (Array.isArray(data)) return { reviews: data }
    return data
  },

  async create(productId: string, body: CreateReviewRequest): Promise<Review> {
    const { data } = await http.post<Review>(`/products/${productId}/reviews`, body)
    return data
  },

  async deleteOwn(reviewId: string): Promise<void> {
    await http.delete(`/reviews/${reviewId}`)
  },
}

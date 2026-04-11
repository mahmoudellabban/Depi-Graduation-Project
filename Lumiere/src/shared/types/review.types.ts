export type Review = {
  id: string
  productId: string
  userId?: string
  rating: number
  comment?: string
  createdAt?: string
}

export type CreateReviewRequest = {
  rating: number
  comment?: string
}

export type ProductReviewsResponse = {
  reviews: Review[]
  avgRating?: number
}

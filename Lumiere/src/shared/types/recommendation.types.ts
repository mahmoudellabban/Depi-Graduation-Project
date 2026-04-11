import type { Product } from '@/shared/types/product.types'

export type Recommendation = {
  id: string
  userId: string
  generatedAt: string
  products: Product[]
}

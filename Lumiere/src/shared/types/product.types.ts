export type ProductVariant = {
  id: string
  sku?: string
  name?: string
  price: number
  currency?: string
  stock: number
}

export type Product = {
  id: string
  name: string
  slug?: string
  description?: string
  categoryId?: string
  categoryName?: string
  avgRating?: number
  images?: string[]
  variants?: ProductVariant[]
}

export type ProductListParams = {
  page?: number
  pageSize?: number
  search?: string
  categoryId?: string
}

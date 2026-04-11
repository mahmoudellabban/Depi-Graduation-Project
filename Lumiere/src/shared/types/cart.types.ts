export type CartLine = {
  /** Server cart row id — required for PUT/DELETE `/cart/items/:cartItemId` */
  cartItemId?: string
  variantId: string
  productId: string
  name: string
  variantLabel?: string
  quantity: number
  unitPrice: number
  currency?: string
  imageUrl?: string
}

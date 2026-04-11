import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/constants/query-keys'
import { productService } from '@/shared/services/productService'
import type { ProductListParams } from '@/shared/types/product.types'

export function useProductsQuery(params?: ProductListParams) {
  return useQuery({
    queryKey: queryKeys.products.list(params),
    queryFn: () => productService.list(params),
  })
}

export function useProductQuery(productId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.products.detail(productId ?? 'unknown'),
    queryFn: () => productService.getById(productId as string),
    enabled: Boolean(productId),
  })
}

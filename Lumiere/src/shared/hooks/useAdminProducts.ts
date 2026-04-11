import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/constants/query-keys'
import { productService } from '@/shared/services/productService'

export function useAdminProductsQuery(params?: { page?: number; pageSize?: number; search?: string }) {
  return useQuery({
    queryKey: queryKeys.admin.products(params),
    queryFn: () => productService.list(params),
  })
}

import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/constants/query-keys'
import { orderService } from '@/shared/services/orderService'

export function useOrdersQuery(params?: { page?: number; pageSize?: number }) {
  return useQuery({
    queryKey: queryKeys.orders.list(params),
    queryFn: () => orderService.list(params),
  })
}

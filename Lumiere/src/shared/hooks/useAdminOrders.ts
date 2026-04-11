import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/constants/query-keys'
import { adminService } from '@/shared/services/adminService'

export function useAdminOrdersQuery(params?: { page?: number; pageSize?: number; status?: string }) {
  return useQuery({
    queryKey: queryKeys.admin.orders(params),
    queryFn: () => adminService.orders(params),
  })
}

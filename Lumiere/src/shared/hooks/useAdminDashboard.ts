import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/constants/query-keys'
import { dashboardService } from '@/shared/services/dashboardService'

export function useAdminDashboardQuery() {
  return useQuery({
    queryKey: queryKeys.admin.dashboard,
    queryFn: () => dashboardService.admin(),
  })
}

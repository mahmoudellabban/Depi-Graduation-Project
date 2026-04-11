import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/constants/query-keys'
import { dashboardService } from '@/shared/services/dashboardService'

export function useCustomerDashboardQuery() {
  return useQuery({
    queryKey: queryKeys.dashboard.customer,
    queryFn: () => dashboardService.customer(),
  })
}

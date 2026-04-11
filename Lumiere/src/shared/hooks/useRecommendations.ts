import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/constants/query-keys'
import { recommendationService } from '@/shared/services/recommendationService'

export function useRecommendationsQuery() {
  return useQuery({
    queryKey: queryKeys.recommendations.profile,
    queryFn: () => recommendationService.getByProfile(),
  })
}

export function useSimilarProductsQuery(productId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.recommendations.similar(productId ?? 'unknown'),
    queryFn: () => recommendationService.getSimilarByProduct(productId as string),
    enabled: Boolean(productId),
  })
}

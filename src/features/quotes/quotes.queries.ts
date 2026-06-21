/**
 * Hook React Query per caricare lo storico preventivi di una build StackPC.
 * Abilitato solo con buildId valido e keyed in queryKeys.quotes.list.
 */
import { useQuery } from '@tanstack/react-query'

import { QuotesService } from '@/features/quotes/quotes.service'
import { queryKeys } from '@/lib/query-keys'

export function useBuildQuotes(buildId: number) {
  return useQuery({
    queryKey: queryKeys.quotes.list(buildId),
    queryFn: async () => {
      const { data } = await QuotesService.list(buildId)
      return data
    },
    enabled: buildId > 0,
  })
}

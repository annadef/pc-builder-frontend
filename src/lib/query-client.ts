/**
 * Istanza singleton React Query Client StackPC con opzioni default (staleTime, retry).
 * Espone resetPrivateQueries per pulire cache build e preventivi al logout o sessione invalida.
 */
import { QueryClient } from '@tanstack/react-query'

import { queryKeys } from '@/lib/query-keys'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
    },
  },
})

export function resetPrivateQueries() {
  queryClient.removeQueries({ queryKey: queryKeys.builds.prefix })
  queryClient.removeQueries({ queryKey: queryKeys.quotes.prefix })
}

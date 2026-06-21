/**
 * Hook React Query per listare componenti e recuperare quelli compatibili con una build StackPC.
 * Alimenta catalogo, editor configurazioni e filtri per categoria/slug.
 */
import { useQuery } from '@tanstack/react-query'

import { ComponentsService } from '@/features/components/components.service'
import type { ComponentListParams } from '@/features/components/components.type'
import { queryKeys } from '@/lib/query-keys'

export function useComponents(params?: ComponentListParams, enabled = true) {
  return useQuery({
    queryKey: queryKeys.components.list(params),
    queryFn: async () => {
      const { data } = await ComponentsService.list(params)
      return data
    },
    enabled,
  })
}

export function useCompatibleComponents(buildId: number, categorySlug: string, enabled = true) {
  return useQuery({
    queryKey: queryKeys.components.compatible(buildId, categorySlug),
    queryFn: async () => {
      const { data } = await ComponentsService.compatible(buildId, categorySlug)
      return data
    },
    enabled: enabled && buildId > 0 && Boolean(categorySlug),
  })
}

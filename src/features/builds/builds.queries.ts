/**
 * Hook React Query per elencare e caricare le configurazioni PC dell'utente StackPC.
 * Le query sono abilitate solo con sessione attiva e keyed per userId nel queryKeys.
 */
import { useQuery } from '@tanstack/react-query'

import { useAuthStore } from '@/features/auth/auth.store'
import { BuildsService } from '@/features/builds/builds.service'
import { queryKeys } from '@/lib/query-keys'

export function useBuilds() {
  const userId = useAuthStore((s) => s.user?.id)

  return useQuery({
    queryKey: queryKeys.builds.all(userId ?? 0),
    queryFn: async () => {
      const { data } = await BuildsService.list()
      return data
    },
    enabled: userId != null,
  })
}

export function useBuild(id: number) {
  return useQuery({
    queryKey: queryKeys.builds.detail(id),
    queryFn: async () => {
      const { data } = await BuildsService.find(id)
      return data
    },
    enabled: id > 0,
  })
}

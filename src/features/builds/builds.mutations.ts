/**
 * Hook React Query per CRUD build e confronto configurazioni StackPC.
 * Aggiorna la cache del dettaglio build e invalida la lista utente dopo create/update.
 */
import { useMutation, type QueryClient } from '@tanstack/react-query'

import { BuildsService } from '@/features/builds/builds.service'
import type { Build, BuildUpdateBody, BuildWriteBody, CompareBuildsBody } from '@/features/builds/builds.type'
import { createCrudMutationHooks } from '@/lib/create-crud-mutations'
import { queryKeys } from '@/lib/query-keys'

function cacheBuildDetail(build: Build, queryClient: QueryClient) {
  queryClient.setQueryData(queryKeys.builds.detail(build.id), build)
}

const buildMutations = createCrudMutationHooks<BuildWriteBody, BuildUpdateBody, Build>({
  queryKey: queryKeys.builds.prefix,
  service: BuildsService,
  onCreated: cacheBuildDetail,
  onUpdated: cacheBuildDetail,
})

export const useCreateBuild = buildMutations.useCreate
export const useUpdateBuild = buildMutations.useUpdate
export const useDeleteBuild = buildMutations.useDelete

export function useCompareBuilds() {
  return useMutation({
    mutationFn: async (body: CompareBuildsBody) => {
      const { data } = await BuildsService.compare(body)
      return data
    },
  })
}

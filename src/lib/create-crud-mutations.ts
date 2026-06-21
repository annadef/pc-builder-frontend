/**
 * Factory generica di hook React Query useCreate/useUpdate/useDelete per risorse CRUD StackPC.
 * Riutilizzata da componenti, categorie e build con invalidazione cache configurabile.
 */
import {
  useMutation,
  useQueryClient,
  type QueryClient,
} from '@tanstack/react-query'

type CrudService<TCreate, TUpdate, TEntity> = {
  create: (body: TCreate) => Promise<{ data: TEntity }>
  update: (id: number, body: Partial<TUpdate>) => Promise<{ data: TEntity }>
  remove: (id: number) => Promise<unknown>
}

type CrudMutationHooksConfig<TCreate, TUpdate, TEntity> = {
  queryKey: readonly unknown[]
  service: CrudService<TCreate, TUpdate, TEntity>
  onCreated?: (entity: TEntity, queryClient: QueryClient) => void
  onUpdated?: (entity: TEntity, queryClient: QueryClient) => void
  onDeleted?: (id: number, queryClient: QueryClient) => void
}

export function createCrudMutationHooks<TCreate, TUpdate = TCreate, TEntity = unknown>({
  queryKey,
  service,
  onCreated,
  onUpdated,
  onDeleted,
}: CrudMutationHooksConfig<TCreate, TUpdate, TEntity>) {
  function useCreate() {
    const queryClient = useQueryClient()

    return useMutation({
      mutationFn: async (body: TCreate) => {
        const { data } = await service.create(body)
        return data
      },
      onSuccess: (entity) => {
        queryClient.invalidateQueries({ queryKey })
        onCreated?.(entity, queryClient)
      },
    })
  }

  function useUpdate() {
    const queryClient = useQueryClient()

    return useMutation({
      mutationFn: async ({ id, body }: { id: number; body: Partial<TUpdate> }) => {
        const { data } = await service.update(id, body)
        return data
      },
      onSuccess: (entity) => {
        queryClient.invalidateQueries({ queryKey })
        onUpdated?.(entity, queryClient)
      },
    })
  }

  function useDelete() {
    const queryClient = useQueryClient()

    return useMutation({
      mutationFn: async (id: number) => {
        await service.remove(id)
        return id
      },
      onSuccess: (id) => {
        queryClient.invalidateQueries({ queryKey })
        onDeleted?.(id, queryClient)
      },
    })
  }

  return { useCreate, useUpdate, useDelete }
}

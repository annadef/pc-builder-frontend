/**
 * Hook React Query per creare, aggiornare ed eliminare componenti nel catalogo StackPC.
 * Generati da createCrudMutationHooks con invalidazione automatica della cache componenti.
 */
import { ComponentsService } from '@/features/components/components.service'
import type { ComponentWriteBody } from '@/features/components/components.type'
import { createCrudMutationHooks } from '@/lib/create-crud-mutations'
import { queryKeys } from '@/lib/query-keys'

const componentMutations = createCrudMutationHooks<ComponentWriteBody, ComponentWriteBody>({
  queryKey: queryKeys.components.all,
  service: ComponentsService,
})

export const useCreateComponent = componentMutations.useCreate
export const useUpdateComponent = componentMutations.useUpdate
export const useDeleteComponent = componentMutations.useDelete

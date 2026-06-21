/**
 * Hook React Query per CRUD categorie componenti nell'area admin StackPC.
 * Invalida anche gli schemi attributi dinamici dopo ogni modifica alle categorie.
 */
import { CategoriesService } from '@/features/categories/categories.service'
import type { CategoryInput } from '@/features/categories/categories.type'
import { createCrudMutationHooks } from '@/lib/create-crud-mutations'
import { queryKeys } from '@/lib/query-keys'
import type { QueryClient } from '@tanstack/react-query'

function syncCategoryAttributeSchemas(_: unknown, queryClient: QueryClient) {
  queryClient.invalidateQueries({ queryKey: queryKeys.categories.attributeSchemas })
}

const categoryMutations = createCrudMutationHooks<CategoryInput, CategoryInput>({
  queryKey: queryKeys.categories.all,
  service: CategoriesService,
  onCreated: syncCategoryAttributeSchemas,
  onUpdated: syncCategoryAttributeSchemas,
  onDeleted: syncCategoryAttributeSchemas,
})

export const useCreateCategory = categoryMutations.useCreate
export const useUpdateCategory = categoryMutations.useUpdate
export const useDeleteCategory = categoryMutations.useDelete

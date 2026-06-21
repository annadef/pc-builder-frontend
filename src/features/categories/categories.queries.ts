/**
 * Hook React Query per categorie di riferimento StackPC e vista arricchita per l'editor.
 * Cache a staleTime lungo (REFERENCE_STALE_TIME) perché i dati cambiano raramente.
 */
import { useQuery, type UseQueryResult } from '@tanstack/react-query'

import { CategoriesService } from '@/features/categories/categories.service'
import type { Category } from '@/features/categories/categories.type'
import {
  enrichCategories,
  type BuildCategoryView,
} from '@/features/categories/categories.view'
import { queryKeys, REFERENCE_STALE_TIME } from '@/lib/query-keys'

async function fetchCategories() {
  const { data } = await CategoriesService.list()
  return data
}

function categoriesQueryOptions<T = Category[]>(select?: (data: Category[]) => T) {
  return {
    queryKey: queryKeys.categories.all,
    queryFn: fetchCategories,
    staleTime: REFERENCE_STALE_TIME,
    select,
  } as const
}

export function useCategories(): UseQueryResult<Category[]> {
  return useQuery(categoriesQueryOptions())
}

export function useBuildCategories(): UseQueryResult<BuildCategoryView[]> {
  return useQuery(categoriesQueryOptions(enrichCategories))
}

export function useAttributeSchemas() {
  return useQuery({
    queryKey: queryKeys.categories.attributeSchemas,
    queryFn: async () => {
      const { data } = await CategoriesService.attributeSchemas()
      return data.schemas
    },
    staleTime: REFERENCE_STALE_TIME,
  })
}

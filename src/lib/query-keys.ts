/**
 * Factory centralizzata delle chiavi React Query StackPC per categorie, componenti, build e quotes.
 * Garantisce coerenza tra query, mutation e invalidazione cache in tutta l'app.
 */
export const REFERENCE_STALE_TIME = 5 * 60 * 1000

export const queryKeys = {
  categories: {
    all: ['categories'] as const,
    attributeSchemas: ['categories', 'attribute-schemas'] as const,
  },
  components: {
    all: ['components'] as const,
    list: (params?: unknown) => ['components', params] as const,
    compatible: (buildId: number, categorySlug: string) =>
      ['components', 'compatible', buildId, categorySlug] as const,
  },
  builds: {
    prefix: ['builds'] as const,
    all: (userId: number) => ['builds', userId] as const,
    detail: (id: number) => ['builds', 'detail', id] as const,
  },
  quotes: {
    prefix: ['quotes'] as const,
    list: (buildId: number) => ['quotes', buildId] as const,
  },
} as const

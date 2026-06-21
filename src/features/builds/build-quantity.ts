/**
 * Utility per quantità massime e clamp degli item per categoria nell'editor build StackPC.
 * Legge i limiti da BuildCategoryView (es. più moduli RAM o dischi storage).
 */
import type { BuildCategoryView } from '@/features/categories/categories.view'

function findCategoryBySlug(
  categories: BuildCategoryView[] | undefined,
  slug: string,
): BuildCategoryView | undefined {
  return categories?.find((category) => category.slug === slug)
}

export function getMaxQuantityForCategory(
  slug: string,
  categories?: BuildCategoryView[],
): number {
  return findCategoryBySlug(categories, slug)?.maxQuantity ?? 1
}

export function categorySupportsQuantity(
  slug: string,
  categories?: BuildCategoryView[],
): boolean {
  return getMaxQuantityForCategory(slug, categories) > 1
}

export function clampItemQuantity(
  slug: string,
  quantity: number,
  categories?: BuildCategoryView[],
): number {
  const max = getMaxQuantityForCategory(slug, categories)
  return Math.min(Math.max(1, Math.trunc(quantity)), max)
}

export function getQuantityLabel(
  slug: string,
  categories?: BuildCategoryView[],
): string {
  return findCategoryBySlug(categories, slug)?.quantityLabel ?? 'Quantità'
}

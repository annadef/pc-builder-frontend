/**
 * Funzioni pure per manipolare gli item di una configurazione StackPC nell'editor.
 * Conversioni input, sostituzione per categoria, totali stimati e progresso slot riempiti.
 */
import type { BuildItem, BuildItemInput } from '@/features/builds/builds.type'
import type { Component } from '@/features/components/components.type'

export function itemsToInputs(items: BuildItem[]): BuildItemInput[] {
  return items.map((item) => ({
    component_id: item.component_id,
    quantity: item.quantity,
  }))
}

export function replaceItemInCategory(
  items: BuildItemInput[],
  component: Component,
  knownComponents: Map<number, Component>,
  quantity?: number,
): BuildItemInput[] {
  const existingInCategory = items.find((item) => {
    const existing = knownComponents.get(item.component_id)
    return existing?.category_id === component.category_id
  })

  const nextQuantity = quantity ?? existingInCategory?.quantity ?? 1

  const withoutCategory = items.filter((item) => {
    const existing = knownComponents.get(item.component_id)
    return existing?.category_id !== component.category_id
  })

  return [...withoutCategory, { component_id: component.id, quantity: nextQuantity }]
}

export function updateItemQuantity(
  items: BuildItemInput[],
  componentId: number,
  quantity: number,
): BuildItemInput[] {
  return items.map((item) =>
    item.component_id === componentId ? { ...item, quantity } : item,
  )
}

export function countMountedPieces(items: BuildItemInput[]): number {
  return items.reduce((total, item) => total + item.quantity, 0)
}

export function getFilledCategorySlugs(
  items?: BuildItem[],
  categories?: Array<{ id: number; slug: string }>,
): Set<string> {
  const slugs = new Set<string>()
  const slugByCategoryId = categories
    ? new Map(categories.map((category) => [category.id, category.slug]))
    : null

  for (const item of items ?? []) {
    const slug =
      item.component?.category?.slug ??
      (item.component?.category_id != null
        ? slugByCategoryId?.get(item.component.category_id)
        : undefined)

    if (slug) {
      slugs.add(slug)
    }
  }

  return slugs
}

export function getCategoryFillProgress(
  categories: Array<{ slug: string }>,
  filledSlugs: ReadonlySet<string>,
) {
  const totalCount = categories.length
  const filledCount = categories.filter((category) => filledSlugs.has(category.slug)).length
  const progressPercent =
    totalCount === 0 ? 0 : Math.round((filledCount / totalCount) * 100)

  return { filledCount, totalCount, progressPercent }
}

export function buildComponentMap(
  items: BuildItem[],
  extra: Component[] = [],
): Map<number, Component> {
  const map = new Map<number, Component>()

  for (const item of items) {
    if (item.component) {
      map.set(item.component_id, item.component)
    }
  }

  for (const component of extra) {
    map.set(component.id, component)
  }

  return map
}

export function estimateTotals(
  items: BuildItemInput[],
  componentById: Map<number, Component>,
) {
  let totalPrice = 0
  let totalWatt = 0

  for (const item of items) {
    const component = componentById.get(item.component_id)
    if (!component) continue

    totalPrice += Number(component.price) * item.quantity
    totalWatt += (component.watt ?? 0) * item.quantity
  }

  return {
    totalPrice: totalPrice.toFixed(2),
    totalWatt,
  }
}

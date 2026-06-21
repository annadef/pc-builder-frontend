/**
 * Hook per lo stato bozza dell'editor build StackPC: nome, item selezionati e categoria attiva.
 * Sincronizza la build caricata con le utility build-items e traccia le modifiche non salvate.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'

import type { Build, BuildItemInput } from '@/features/builds/builds.type'
import type { Component } from '@/features/components/components.type'
import {
  buildComponentMap,
  countMountedPieces,
  itemsToInputs,
  replaceItemInCategory,
  updateItemQuantity,
} from '@/lib/build-items'
import type { BuildCategoryView } from '@/features/categories/categories.view'
import { clampItemQuantity } from '@/features/builds/build-quantity'

type UseBuildEditorDraftOptions = {
  build: Build | undefined
  isNew: boolean
  initialCategorySlug?: string | null
  categories?: BuildCategoryView[]
  onDraftChange?: () => void
}

export function useBuildEditorDraft({
  build,
  isNew,
  initialCategorySlug,
  categories,
  onDraftChange,
}: UseBuildEditorDraftOptions) {
  const [name, setName] = useState('Nuova configurazione')
  const [items, setItems] = useState<BuildItemInput[]>([])
  const [componentMap, setComponentMap] = useState<Map<number, Component>>(new Map())
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialCategorySlug ?? null)
  const [hydratedBuild, setHydratedBuild] = useState<Build | null>(null)
  const [initialized, setInitialized] = useState(isNew)

  useEffect(() => {
    if (isNew || !build || initialized) return

    setName(build.name)
    setItems(itemsToInputs(build.items ?? []))
    setComponentMap(buildComponentMap(build.items ?? []))
    setHydratedBuild(build)
    setInitialized(true)
  }, [build, initialized, isNew])

  useEffect(() => {
    if (initialCategorySlug) {
      setSelectedSlug(initialCategorySlug)
    }
  }, [initialCategorySlug])

  const { filledBySlug, quantitiesBySlug } = useMemo(() => {
    const filled = new Map<string, Component>()
    const quantities = new Map<string, number>()

    for (const item of items) {
      const component = componentMap.get(item.component_id)
      const slug = component?.category?.slug
      if (!slug || !component) continue

      filled.set(slug, component)
      quantities.set(slug, item.quantity)
    }

    return { filledBySlug: filled, quantitiesBySlug: quantities }
  }, [items, componentMap])

  const mountedPieceCount = countMountedPieces(items)

  const touchDraft = useCallback(() => {
    onDraftChange?.()
  }, [onDraftChange])

  const selectComponent = useCallback(
    (component: Component) => {
      setComponentMap((prev) => {
        const next = new Map(prev).set(component.id, component)
        setItems((prevItems) => replaceItemInCategory(prevItems, component, next))
        return next
      })
      touchDraft()
    },
    [touchDraft],
  )

  const removeCategory = useCallback(
    (slug: string) => {
      const component = filledBySlug.get(slug)
      if (!component) return

      setItems((prev) => prev.filter((item) => item.component_id !== component.id))
      touchDraft()
    },
    [filledBySlug, touchDraft],
  )

  const changeQuantity = useCallback(
    (slug: string, componentId: number, quantity: number) => {
      setItems((prev) =>
        updateItemQuantity(prev, componentId, clampItemQuantity(slug, quantity, categories)),
      )
      touchDraft()
    },
    [categories, touchDraft],
  )

  const applySavedBuild = useCallback((saved: Build) => {
    setComponentMap(buildComponentMap(saved.items ?? []))
    setItems(itemsToInputs(saved.items ?? []))
  }, [])

  return {
    name,
    setName,
    items,
    componentMap,
    selectedSlug,
    setSelectedSlug,
    hydratedBuild,
    filledBySlug,
    quantitiesBySlug,
    mountedPieceCount,
    selectComponent,
    removeCategory,
    changeQuantity,
    applySavedBuild,
  }
}

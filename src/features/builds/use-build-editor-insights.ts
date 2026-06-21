/**
 * Hook per insight live nell'editor build StackPC: compatibilità, completezza e totali stimati.
 * Combina preview API debounced con dati già presenti sulla build salvata.
 */
import { useCallback, useEffect, useState } from 'react'

import type {
  Build,
  BuildCompleteness,
  BuildItemInput,
  CompatibilityResult,
} from '@/features/builds/builds.type'
import type { Component } from '@/features/components/components.type'
import { useBuildPreview } from '@/features/builds/use-build-preview'
import { estimateTotals } from '@/lib/build-items'

type UseBuildEditorInsightsOptions = {
  items: BuildItemInput[]
  componentMap: Map<number, Component>
  hydratedBuild: Build | null
}

export function useBuildEditorInsights({
  items,
  componentMap,
  hydratedBuild,
}: UseBuildEditorInsightsOptions) {
  const { preview, isLoading: isPreviewLoading, error: previewError } = useBuildPreview(items)

  const [compatibility, setCompatibility] = useState<CompatibilityResult | null>(null)
  const [completeness, setCompleteness] = useState<BuildCompleteness | null>(null)

  useEffect(() => {
    if (!hydratedBuild) return

    setCompatibility(hydratedBuild.compatibility ?? null)
    setCompleteness(hydratedBuild.completeness ?? null)
  }, [hydratedBuild])

  useEffect(() => {
    if (!preview) return

    setCompleteness(preview.completeness)
    setCompatibility(items.length === 0 ? null : preview.compatibility)
  }, [preview, items.length])

  const displayTotals = preview
    ? { totalPrice: preview.total_price, totalWatt: preview.total_watt }
    : estimateTotals(items, componentMap)

  const applyFromBuild = useCallback((build: Pick<Build, 'compatibility' | 'completeness'>) => {
    setCompatibility(build.compatibility ?? null)
    setCompleteness(build.completeness ?? null)
  }, [])

  return {
    compatibility,
    completeness,
    displayTotals,
    isPreviewLoading,
    previewError,
    setCompatibility,
    applyFromBuild,
  }
}

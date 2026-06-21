/**
 * Tipi delle configurazioni PC StackPC: item, completezza, compatibilità e confronto build.
 * Modelli condivisi tra editor, preview API, preventivi e servizi HTTP builds.
 */
import type { Component } from '@/features/components/components.type'

type BuildCategoryRef = {
  slug: string
  label: string
}

export type BuildCompleteness = {
  missing_required: BuildCategoryRef[]
  missing_optional: BuildCategoryRef[]
  mounted_count: number
  is_partial: boolean
  is_complete: boolean
}

export type CompatibilityResult = {
  errors: string[]
  warnings: string[]
  total_watt?: number
  psu_capacity?: number | null
}

export type BuildItem = {
  id: number
  build_id: number
  component_id: number
  quantity: number
  price: string
  created_at: string
  updated_at: string
  component?: Component
}

export type Build = {
  id: number
  user_id: number
  name: string
  status: string
  status_label: string
  total_price: string
  total_watt: number
  created_at: string
  updated_at: string
  items?: BuildItem[]
  compatibility?: CompatibilityResult
  completeness?: BuildCompleteness
}

export type BuildItemInput = {
  component_id: number
  quantity: number
}

export type BuildWriteBody = {
  name: string
  items: BuildItemInput[]
}

export type BuildUpdateBody = {
  name?: string
  items?: BuildItemInput[]
}

export type BuildPreviewBody = {
  items: BuildItemInput[]
}

export type BuildPreviewResponse = {
  total_price: string
  total_watt: number
  compatibility: CompatibilityResult
  completeness: BuildCompleteness
}

export type CompareBuildsBody = {
  build_ids: [number, number]
}

type CompareBuildSummary = {
  id: number
  name: string
  status: string
  status_label: string
  total_price: string
  total_watt: number
  items_by_category: Record<
    string,
    Array<{
      category: string
      component_id: number
      name: string
      sku: string | null
      quantity: number
      line_price: string
      unit_watt: number | null
    }>
  >
}

export type CompareBuildsResponse = {
  build_ids: [number, number]
  categories: string[]
  builds: CompareBuildSummary[]
}

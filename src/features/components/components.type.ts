/**
 * Tipi del catalogo componenti StackPC: attributi tecnici, prezzo, watt e risposte API.
 * Include i parametri di lista, il body di scrittura e i risultati di compatibilità.
 */
import type { Category } from '@/features/categories/categories.type'
import type { CompatibilityResult } from '@/features/builds/builds.type'

export type ComponentAttributes = {
  socket?: string
  ram_type?: string
  type?: string
  speed?: number | string
  wattage?: number | string
  capacity?: number | string
  format?: string
  [key: string]: unknown
}

export type Component = {
  id: number
  category_id: number
  name: string
  sku: string | null
  price: string
  watt: number | null
  attributes: ComponentAttributes | null
  brand: string | null
  created_at: string
  updated_at: string
  category?: Category
  compatibility?: CompatibilityResult
}

export type ComponentListParams = {
  category_slug?: string
  brand?: string
  q?: string
  min_price?: number
  max_price?: number
  per_page?: number
  page?: number
}

export type CompatibleComponentsResponse = {
  build_id: number
  category: Category
  results: Component[]
}

export type ComponentWriteBody = {
  category_id: number
  name: string
  sku?: string | null
  price: number | string
  watt?: number | null
  attributes?: ComponentAttributes | null
  brand?: string | null
}

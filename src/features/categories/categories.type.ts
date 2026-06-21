/**
 * Tipi delle categorie componenti StackPC (CPU, GPU, RAM, ecc.) e input per CRUD admin.
 * Definisce slug, ordine, quantità massima e flag di completezza della configurazione.
 */
type CategorySlug =
  | 'cpu'
  | 'gpu'
  | 'ram'
  | 'motherboard'
  | 'psu'
  | 'case'
  | 'storage'
  | 'cooling'

export type Category = {
  id: number
  name: string
  slug: CategorySlug | string
  short_label: string | null
  sort_order: number
  max_quantity: number
  quantity_label: string | null
  required_for_complete: boolean
  optional_for_complete: boolean
  components_count?: number
  created_at: string
  updated_at: string
}

export type CategoryInput = Pick<Category, 'name' | 'slug'> & {
  short_label?: string | null
  sort_order?: number
}

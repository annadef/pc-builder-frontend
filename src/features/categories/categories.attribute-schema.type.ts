/**
 * Tipi degli schemi attributi dinamici per categoria componente in StackPC.
 * Descrivono campi form (testo/select, obbligatorietà, opzioni) restituiti dall'API admin.
 */
export type ComponentAttributeFieldSchema = {
  key: string
  label: string
  required: boolean
  type: 'text' | 'select'
  value_type: 'string' | 'number'
  placeholder?: string | null
  options: string[]
}

export type AttributeSchemasResponse = {
  schemas: Record<string, ComponentAttributeFieldSchema[]>
}

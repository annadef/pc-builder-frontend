/**
 * Helper per attributi dinamici dei componenti StackPC derivati dagli schemi per categoria.
 * Conversione form ↔ API, chiavi obbligatorie e valori iniziali per react-hook-form admin.
 */
import type { ComponentAttributeFieldSchema } from '@/features/categories/categories.attribute-schema.type'

export function allAttributeKeysFromSchemas(
  schemas: Record<string, ComponentAttributeFieldSchema[]>,
): string[] {
  return [...new Set(Object.values(schemas).flat().map((field) => field.key))]
}

export function getAttributeFieldsForCategory(
  schemas: Record<string, ComponentAttributeFieldSchema[]>,
  slug: string | undefined,
): ComponentAttributeFieldSchema[] {
  if (!slug) return []
  return schemas[slug] ?? []
}

export function getRequiredAttributeKeys(
  schemas: Record<string, ComponentAttributeFieldSchema[]>,
  slug: string | undefined,
): string[] {
  return getAttributeFieldsForCategory(schemas, slug)
    .filter((field) => field.required)
    .map((field) => field.key)
}

export function emptyAttributeFormValues(
  attributeKeys: string[],
): Record<string, string> {
  return Object.fromEntries(attributeKeys.map((key) => [key, '']))
}

export function attributesToFormValues(
  attributes: Record<string, unknown> | null | undefined,
  attributeKeys: string[],
): Record<string, string> {
  const base = emptyAttributeFormValues(attributeKeys)
  if (!attributes) return base

  for (const key of attributeKeys) {
    const value = attributes[key]
    if (value != null && value !== '') {
      base[key] = String(value)
    }
  }

  return base
}

export function formValuesToAttributes(
  schemas: Record<string, ComponentAttributeFieldSchema[]>,
  slug: string | undefined,
  values: object,
): Record<string, string | number> | null {
  const record = values as Record<string, unknown>
  const fields = getAttributeFieldsForCategory(schemas, slug)
  if (!fields.length) return null

  const attributes: Record<string, string | number> = {}

  for (const field of fields) {
    const raw = String(record[field.key] ?? '').trim()
    if (!raw) continue

    if (field.value_type === 'number') {
      const parsed = Number(raw)
      attributes[field.key] = Number.isFinite(parsed) ? parsed : raw
      continue
    }

    attributes[field.key] = raw
  }

  return Object.keys(attributes).length > 0 ? attributes : null
}

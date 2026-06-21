/**
 * Schema Zod dinamico per creare/modificare componenti PC in StackPC, inclusi attributi per categoria.
 * Integra gli schemi attributi delle categorie e genera resolver react-hook-form.
 */
import { z } from 'zod'
import type { Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import type { ComponentAttributeFieldSchema } from '@/features/categories/categories.attribute-schema.type'
import { getRequiredAttributeKeys } from '@/lib/component-attributes'

const componentCoreSchema = z.object({
  category_id: z.coerce.number().int().positive('Seleziona una categoria'),
  name: z.string().trim().min(1, 'Nome obbligatorio').max(255, 'Nome troppo lungo'),
  sku: z.string().max(255, 'SKU troppo lungo').optional().or(z.literal('')),
  brand: z.string().max(255, 'Brand troppo lungo').optional().or(z.literal('')),
  price: z.coerce.number().min(0, 'Il prezzo deve essere ≥ 0'),
  watt: z
    .string()
    .optional()
    .or(z.literal(''))
    .refine((value) => !value?.trim() || /^\d+$/.test(value.trim()), 'Watt non validi'),
})

const componentFormBaseSchema = componentCoreSchema.passthrough()

export type ComponentFormInput = z.infer<typeof componentFormBaseSchema>

function createComponentFormSchema(
  categorySlugById: (id: number) => string | undefined,
  schemasBySlug: Record<string, ComponentAttributeFieldSchema[]>,
) {
  return componentFormBaseSchema.superRefine((values, ctx) => {
    const slug = categorySlugById(values.category_id)

    if (!slug) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['category_id'],
        message: 'Categoria non valida',
      })
      return
    }

    const record = values as ComponentFormInput

    for (const key of getRequiredAttributeKeys(schemasBySlug, slug)) {
      const value = record[key]
      if (typeof value !== 'string' || !value.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: [key],
          message: 'Campo obbligatorio per questa categoria',
        })
      }
    }
  })
}

export function createComponentFormResolver(
  categorySlugById: (id: number) => string | undefined,
  schemasBySlug: Record<string, ComponentAttributeFieldSchema[]>,
): Resolver<ComponentFormInput> {
  return zodResolver(createComponentFormSchema(categorySlugById, schemasBySlug)) as Resolver<ComponentFormInput>
}

export function buildDefaultComponentFormValues(attributeKeys: string[]): ComponentFormInput {
  return {
    category_id: 0,
    name: '',
    sku: '',
    brand: '',
    price: 0,
    watt: '',
    ...Object.fromEntries(attributeKeys.map((key) => [key, ''])),
  }
}

export function componentFormToBody(
  values: ComponentFormInput,
  attributes: Record<string, string | number> | null,
) {
  return {
    category_id: values.category_id,
    name: values.name.trim(),
    sku: values.sku?.trim() || null,
    brand: values.brand?.trim() || null,
    price: values.price,
    watt: values.watt?.trim() ? Number(values.watt.trim()) : null,
    attributes,
  }
}

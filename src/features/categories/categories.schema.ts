/**
 * Schema Zod e mapper per il form admin categorie StackPC (nome, slug, ordine, etichetta).
 * Converte i valori del form nel body API CategoryInput per create/update.
 */
import { z } from 'zod'

export const categoryFormSchema = z.object({
  name: z.string().trim().min(1, 'Nome obbligatorio').max(255, 'Nome troppo lungo'),
  slug: z
    .string()
    .trim()
    .min(1, 'Slug obbligatorio')
    .max(64, 'Slug troppo lungo')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Usa solo minuscole, numeri e trattini'),
  short_label: z.string().max(32, 'Massimo 32 caratteri').optional().or(z.literal('')),
  sort_order: z.coerce.number().int('Ordine non valido').min(0, 'Minimo 0'),
})

export type CategoryFormInput = z.infer<typeof categoryFormSchema>

export function categoryFormToBody(values: CategoryFormInput) {
  return {
    name: values.name.trim(),
    slug: values.slug.trim(),
    short_label: values.short_label?.trim() || null,
    sort_order: values.sort_order,
  }
}

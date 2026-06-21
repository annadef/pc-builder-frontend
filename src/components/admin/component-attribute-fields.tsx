/**
 * Campi dinamici per gli attributi tecnici di un componente nel pannello admin.
 * Renderizza input o select in base allo schema della categoria selezionata.
 */
import type { FieldErrors, UseFormRegister } from 'react-hook-form'

import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { NativeSelect } from '@/components/ui/native-select'
import type { ComponentAttributeFieldSchema } from '@/features/categories/categories.attribute-schema.type'
import type { ComponentFormInput } from '@/features/components/components.schema'

type ComponentAttributeFieldsProps = {
  categorySlug: string | undefined
  fields: ComponentAttributeFieldSchema[]
  isLoading?: boolean
  register: UseFormRegister<ComponentFormInput>
  errors: FieldErrors<ComponentFormInput>
}

export function ComponentAttributeFields({
  categorySlug,
  fields,
  isLoading = false,
  register,
  errors,
}: ComponentAttributeFieldsProps) {
  if (isLoading) {
    return (
      <p className="text-sm text-muted-foreground sm:col-span-2">
        Caricamento schema attributi...
      </p>
    )
  }

  if (!categorySlug) {
    return null
  }

  if (fields.length === 0) {
    return (
      <p className="text-sm text-muted-foreground sm:col-span-2">
        Nessun attributo configurato per questa categoria.
      </p>
    )
  }

  return (
    <>
      <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground sm:col-span-2">
        Attributi · {categorySlug}
      </p>
      {fields.map((field) => {
        const error = errors[field.key]

        return (
          <Field key={field.key}>
            <FieldLabel htmlFor={`attr-${field.key}`}>
              {field.label}
              {field.required ? ' *' : ''}
            </FieldLabel>
            {field.type === 'select' && field.options.length > 0 ? (
              <NativeSelect
                id={`attr-${field.key}`}
                invalid={Boolean(error)}
                {...register(field.key)}
              >
                <option value="">Seleziona...</option>
                {field.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </NativeSelect>
            ) : (
              <Input
                id={`attr-${field.key}`}
                type={field.value_type === 'number' ? 'number' : 'text'}
                placeholder={field.placeholder ?? undefined}
                aria-invalid={Boolean(error)}
                {...register(field.key)}
              />
            )}
            <FieldError>{error?.message as string | undefined}</FieldError>
          </Field>
        )
      })}
    </>
  )
}

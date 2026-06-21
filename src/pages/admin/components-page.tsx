/**
 * Pagina admin per gestire il catalogo componenti hardware (CRUD).
 * Consente di creare, modificare ed eliminare componenti con attributi per categoria.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { useForm, Controller, useWatch } from 'react-hook-form'

import { ComponentAttributeFields } from '@/components/admin/component-attribute-fields'
import {
  AdminFormActions,
  AdminFormShell,
  AdminResourcePage,
  AdminResourceTable,
  AdminRowActions,
} from '@/components/admin/admin-resource-page'
import { DataTableCell, DataTableRow } from '@/components/ui/data-table'
import { Button } from '@/components/ui/button'
import { InlineAlert } from '@/components/ui/alert'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { NativeSelect } from '@/components/ui/native-select'
import { useAdminEditForm } from '@/features/admin/use-admin-edit-form'
import { useAttributeSchemas, useCategories } from '@/features/categories/categories.queries'
import {
  useCreateComponent,
  useDeleteComponent,
  useUpdateComponent,
} from '@/features/components/components.mutations'
import { useComponents } from '@/features/components/components.queries'
import {
  buildDefaultComponentFormValues,
  componentFormToBody,
  createComponentFormResolver,
  type ComponentFormInput,
} from '@/features/components/components.schema'
import type { Component } from '@/features/components/components.type'
import {
  allAttributeKeysFromSchemas,
  attributesToFormValues,
  emptyAttributeFormValues,
  formValuesToAttributes,
  getAttributeFieldsForCategory,
} from '@/lib/component-attributes'
const AdminComponentsPage = () => {
  const [page, setPage] = useState(1)

  const { data: paginated, isLoading, isError } = useComponents({ page, per_page: 20 })
  const { data: categories } = useCategories()
  const { data: schemasBySlug, isLoading: schemasLoading, isError: schemasError } =
    useAttributeSchemas()

  const createComponent = useCreateComponent()
  const updateComponent = useUpdateComponent()
  const deleteComponent = useDeleteComponent()

  const schemas = schemasBySlug ?? {}
  const attributeKeys = useMemo(() => allAttributeKeysFromSchemas(schemas), [schemas])
  const defaultValues = useMemo(
    () => buildDefaultComponentFormValues(attributeKeys),
    [attributeKeys],
  )

  const getCategorySlug = useCallback(
    (id: number) => categories?.find((category) => category.id === id)?.slug,
    [categories],
  )

  const resolver = useMemo(
    () => createComponentFormResolver(getCategorySlug, schemas),
    [getCategorySlug, schemas],
  )

  const form = useForm<ComponentFormInput>({
    resolver,
    defaultValues,
  })

  const prevCategoryIdRef = useRef<number | null>(null)
  const schemasInitializedRef = useRef(false)

  const selectedCategoryId = useWatch({
    control: form.control,
    name: 'category_id',
    defaultValue: 0,
  })
  const selectedCategorySlug = categories?.find(
    (category) => category.id === Number(selectedCategoryId),
  )?.slug
  const selectedAttributeFields = getAttributeFieldsForCategory(schemas, selectedCategorySlug)

  const { editingId, startEdit, resetForm, onSubmit, handleDelete, isSaving } = useAdminEditForm<
    ComponentFormInput,
    Component,
    ReturnType<typeof componentFormToBody>
  >({
    form,
    defaultValues,
    mutations: {
      create: createComponent,
      update: updateComponent,
      remove: deleteComponent,
    },
    toBody: (values) => {
      const slug = categories?.find((category) => category.id === values.category_id)?.slug
      const attributes = formValuesToAttributes(schemas, slug, values)
      return componentFormToBody(values, attributes)
    },
    toFormValues: (component) => ({
      category_id: component.category_id,
      name: component.name,
      sku: component.sku ?? '',
      brand: component.brand ?? '',
      price: Number(component.price),
      watt: component.watt != null ? String(component.watt) : '',
      ...attributesToFormValues(component.attributes, attributeKeys),
    }),
    deleteConfirmMessage: 'Eliminare questo componente?',
    onReset: () => {
      prevCategoryIdRef.current = null
    },
    onStartEdit: (component) => {
      prevCategoryIdRef.current = component.category_id
    },
  })

  useEffect(() => {
    if (!attributeKeys.length || schemasInitializedRef.current) return
    schemasInitializedRef.current = true

    form.reset({
      ...buildDefaultComponentFormValues(attributeKeys),
      ...form.getValues(),
    })
  }, [attributeKeys, form])

  useEffect(() => {
    const categoryId = Number(selectedCategoryId) || 0

    if (!categoryId) {
      if (prevCategoryIdRef.current) {
        form.reset({ ...form.getValues(), ...emptyAttributeFormValues(attributeKeys) })
        for (const key of attributeKeys) {
          form.clearErrors(key)
        }
      }
      prevCategoryIdRef.current = null
      return
    }

    if (prevCategoryIdRef.current != null && prevCategoryIdRef.current !== categoryId) {
      form.reset({ ...form.getValues(), ...emptyAttributeFormValues(attributeKeys) })
      for (const key of attributeKeys) {
        form.clearErrors(key)
      }
    }

    prevCategoryIdRef.current = categoryId
  }, [attributeKeys, selectedCategoryId, form])

  const components = paginated?.data ?? []

  return (
    <AdminResourcePage
      title="Gestione componenti"
      description="Crea e modifica i componenti del catalogo. Dopo la scelta della categoria compaiono gli attributi tecnici da compilare."
      banner={
        schemasError ? (
          <InlineAlert message="Impossibile caricare lo schema attributi dal server." />
        ) : null
      }
      form={
        <AdminFormShell
          form={form}
          onSubmit={onSubmit}
          rootError={form.formState.errors.root?.message}
          actions={
            <AdminFormActions
              editingId={editingId}
              isSaving={isSaving}
              onCancel={resetForm}
              createLabel="Crea componente"
              updateLabel="Aggiorna"
              disabled={schemasLoading || schemasError}
            />
          }
        >
          <Field>
            <FieldLabel htmlFor="comp-category">Categoria</FieldLabel>
            <Controller
              name="category_id"
              control={form.control}
              render={({ field }) => (
                <NativeSelect
                  id="comp-category"
                  invalid={Boolean(form.formState.errors.category_id)}
                  value={Number(field.value) > 0 ? Number(field.value) : ''}
                  onChange={(event) => {
                    const next = Number(event.target.value)
                    field.onChange(Number.isFinite(next) && next > 0 ? next : 0)
                  }}
                  onBlur={field.onBlur}
                  name={field.name}
                  ref={field.ref}
                >
                  <option value="">Seleziona...</option>
                  {categories?.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name} ({cat.slug})
                    </option>
                  ))}
                </NativeSelect>
              )}
            />
            <FieldError>{form.formState.errors.category_id?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="comp-name">Nome</FieldLabel>
            <Input
              id="comp-name"
              aria-invalid={Boolean(form.formState.errors.name)}
              {...form.register('name')}
            />
            <FieldError>{form.formState.errors.name?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="comp-brand">Brand</FieldLabel>
            <Input id="comp-brand" {...form.register('brand')} />
            <FieldError>{form.formState.errors.brand?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="comp-sku">SKU</FieldLabel>
            <Input id="comp-sku" {...form.register('sku')} />
            <FieldError>{form.formState.errors.sku?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="comp-price">Prezzo (€)</FieldLabel>
            <Input
              id="comp-price"
              type="number"
              min={0}
              step="0.01"
              aria-invalid={Boolean(form.formState.errors.price)}
              {...form.register('price')}
            />
            <FieldError>{form.formState.errors.price?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="comp-watt">Watt</FieldLabel>
            <Input
              id="comp-watt"
              type="number"
              min={0}
              aria-invalid={Boolean(form.formState.errors.watt)}
              {...form.register('watt')}
            />
            <FieldError>{form.formState.errors.watt?.message}</FieldError>
          </Field>

          <ComponentAttributeFields
            categorySlug={selectedCategorySlug}
            fields={selectedAttributeFields}
            isLoading={schemasLoading}
            register={form.register}
            errors={form.formState.errors}
          />
        </AdminFormShell>
      }
      table={
        <AdminResourceTable
          isLoading={isLoading}
          isError={isError}
          errorMessage="Errore nel caricamento componenti."
          headers={['Nome', 'Categoria', 'Prezzo', 'Watt', 'Azioni']}
          footer={
            paginated && paginated.last_page > 1 ? (
              <div className="flex w-full items-center justify-center gap-3 pt-4">
                <Button
                  type="button"
                  variant="brick-outline"
                  size="icon"
                  disabled={page <= 1}
                  aria-label="Pagina precedente"
                  onClick={() => setPage((p) => p - 1)}
                >
                  <ChevronLeftIcon />
                </Button>
                <span className="text-sm text-muted-foreground">
                  Pagina {paginated.current_page} di {paginated.last_page}
                </span>
                <Button
                  type="button"
                  variant="brick-outline"
                  size="icon"
                  disabled={page >= paginated.last_page}
                  aria-label="Pagina successiva"
                  onClick={() => setPage((p) => p + 1)}
                >
                  <ChevronRightIcon />
                </Button>
              </div>
            ) : null
          }
        >
          {components.map((component) => (
            <DataTableRow key={component.id}>
              <DataTableCell>
                <p className="font-medium">{component.name}</p>
                <p className="text-xs text-muted-foreground">
                  {component.brand ?? component.sku ?? '—'}
                </p>
              </DataTableCell>
              <DataTableCell>{component.category?.name ?? component.category_id}</DataTableCell>
              <DataTableCell>€ {component.price}</DataTableCell>
              <DataTableCell>{component.watt ?? '—'}</DataTableCell>
              <DataTableCell>
                <AdminRowActions
                  onEdit={() => startEdit(component)}
                  onDelete={() => handleDelete(component.id)}
                />
              </DataTableCell>
            </DataTableRow>
          ))}
        </AdminResourceTable>
      }
    />
  )
}

export default AdminComponentsPage

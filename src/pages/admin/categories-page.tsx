/**
 * Pagina admin per gestire le categorie di componenti hardware (CRUD).
 * Consente di definire nome, slug e metadati visivi delle categorie del catalogo.
 */
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import {
  AdminFormActions,
  AdminFormShell,
  AdminResourcePage,
  AdminResourceTable,
  AdminRowActions,
} from '@/components/admin/admin-resource-page'
import { DataTableCell, DataTableRow } from '@/components/ui/data-table'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useAdminEditForm } from '@/features/admin/use-admin-edit-form'
import { useCategories } from '@/features/categories/categories.queries'
import {
  useCreateCategory,
  useDeleteCategory,
  useUpdateCategory,
} from '@/features/categories/categories.mutations'
import {
  categoryFormSchema,
  categoryFormToBody,
  type CategoryFormInput,
} from '@/features/categories/categories.schema'
import type { Category } from '@/features/categories/categories.type'

const defaultValues: CategoryFormInput = {
  name: '',
  slug: '',
  short_label: '',
  sort_order: 0,
}

const AdminCategoriesPage = () => {
  const { data: categories, isLoading, isError } = useCategories()
  const createCategory = useCreateCategory()
  const updateCategory = useUpdateCategory()
  const deleteCategory = useDeleteCategory()

  const form = useForm<CategoryFormInput>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues,
  })

  const { editingId, startEdit, resetForm, onSubmit, handleDelete, isSaving } = useAdminEditForm<
    CategoryFormInput,
    Category,
    ReturnType<typeof categoryFormToBody>
  >({
    form,
    defaultValues,
    mutations: {
      create: createCategory,
      update: updateCategory,
      remove: deleteCategory,
    },
    toBody: categoryFormToBody,
    toFormValues: (category) => ({
      name: category.name,
      slug: category.slug,
      short_label: category.short_label ?? '',
      sort_order: category.sort_order,
    }),
    deleteConfirmMessage: 'Eliminare questa categoria?',
  })

  return (
    <AdminResourcePage
      title="Gestione categorie"
      description="Crea e modifica le categorie."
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
              createLabel="Crea categoria"
              updateLabel="Aggiorna"
            />
          }
        >
          <Field>
            <FieldLabel htmlFor="cat-name">Nome</FieldLabel>
            <Input
              id="cat-name"
              aria-invalid={Boolean(form.formState.errors.name)}
              {...form.register('name')}
            />
            <FieldError>{form.formState.errors.name?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="cat-slug">Slug</FieldLabel>
            <Input
              id="cat-slug"
              aria-invalid={Boolean(form.formState.errors.slug)}
              {...form.register('slug')}
            />
            <FieldError>{form.formState.errors.slug?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="cat-short">Etichetta breve</FieldLabel>
            <Input
              id="cat-short"
              aria-invalid={Boolean(form.formState.errors.short_label)}
              {...form.register('short_label')}
            />
            <FieldError>{form.formState.errors.short_label?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="cat-order">Ordine</FieldLabel>
            <Input
              id="cat-order"
              type="number"
              min={0}
              aria-invalid={Boolean(form.formState.errors.sort_order)}
              {...form.register('sort_order')}
            />
            <FieldError>{form.formState.errors.sort_order?.message}</FieldError>
          </Field>
        </AdminFormShell>
      }
      table={
        <AdminResourceTable
          isLoading={isLoading}
          isError={isError}
          errorMessage="Errore nel caricamento categorie."
          headers={['Nome', 'Slug', 'Breve', 'Ordine', 'Componenti', 'Azioni']}
        >
          {categories?.map((category) => {
            const componentCount = category.components_count ?? 0
            const hasComponents = componentCount > 0
            const deleteDisabledReason = hasComponents
              ? 'Elimina prima i componenti dal catalogo.'
              : undefined

            return (
              <DataTableRow key={category.id}>
                <DataTableCell>{category.name}</DataTableCell>
                <DataTableCell>{category.slug}</DataTableCell>
                <DataTableCell>{category.short_label ?? '—'}</DataTableCell>
                <DataTableCell>{category.sort_order}</DataTableCell>
                <DataTableCell>
                  {hasComponents ? (
                    <span className="font-medium text-foreground">{componentCount}</span>
                  ) : (
                    <span className="text-muted-foreground">0</span>
                  )}
                </DataTableCell>
                <DataTableCell>
                  <AdminRowActions
                    onEdit={() => startEdit(category)}
                    onDelete={() => handleDelete(category.id)}
                    deleteDisabled={hasComponents}
                    deleteDisabledReason={deleteDisabledReason}
                  />
                </DataTableCell>
              </DataTableRow>
            )
          })}
        </AdminResourceTable>
      }
    />
  )
}

export default AdminCategoriesPage

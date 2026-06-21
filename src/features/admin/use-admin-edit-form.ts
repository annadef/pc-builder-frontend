/**
 * Hook riutilizzabile per form CRUD nell'area admin StackPC (componenti, categorie, ecc.).
 * Gestisce modalità creazione/modifica, conferma eliminazione e errori API su react-hook-form.
 */
import { useCallback, useState } from 'react'
import type { FieldValues, UseFormReturn } from 'react-hook-form'

import { getApiErrorMessage } from '@/lib/api-error'
import { useConfirm } from '@/components/confirm/confirm-dialog-provider'

import { adminResourceFormId } from '@/components/admin/admin-resource-page'

function scrollToAdminResourceForm() {
  requestAnimationFrame(() => {
    document.getElementById(adminResourceFormId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  })
}

type AdminMutations<TBody> = {
  create: { mutateAsync: (body: TBody) => Promise<unknown>; isPending: boolean }
  update: {
    mutateAsync: (args: { id: number; body: Partial<TBody> }) => Promise<unknown>
    isPending: boolean
  }
  remove: { mutateAsync: (id: number) => Promise<unknown> }
}

type UseAdminEditFormOptions<
  TForm extends FieldValues,
  TEntity extends { id: number },
  TBody,
> = {
  form: UseFormReturn<TForm>
  defaultValues: TForm
  mutations: AdminMutations<TBody>
  toBody: (values: TForm) => TBody
  toFormValues: (entity: TEntity) => TForm
  deleteConfirmMessage: string
  onReset?: () => void
  onStartEdit?: (entity: TEntity) => void
}

export function useAdminEditForm<
  TForm extends FieldValues,
  TEntity extends { id: number },
  TBody,
>({
  form,
  defaultValues,
  mutations,
  toBody,
  toFormValues,
  deleteConfirmMessage,
  onReset,
  onStartEdit,
}: UseAdminEditFormOptions<TForm, TEntity, TBody>) {
  const [editingId, setEditingId] = useState<number | null>(null)
  const { requestConfirmation } = useConfirm()

  const resetForm = useCallback(() => {
    setEditingId(null)
    form.reset(defaultValues)
    form.clearErrors('root')
    onReset?.()
  }, [defaultValues, form, onReset])

  const startEdit = useCallback(
    (entity: TEntity) => {
      setEditingId(entity.id)
      form.reset(toFormValues(entity))
      form.clearErrors('root')
      onStartEdit?.(entity)
      scrollToAdminResourceForm()
    },
    [form, onStartEdit, toFormValues],
  )

  const onSubmit = async (values: TForm) => {
    form.clearErrors('root')

    try {
      const body = toBody(values)
      if (editingId) {
        await mutations.update.mutateAsync({ id: editingId, body })
      } else {
        await mutations.create.mutateAsync(body)
      }
      resetForm()
    } catch (err) {
      form.setError('root', { message: getApiErrorMessage(err) })
    }
  }

  const handleDelete = async (id: number) => {
    const confirmed = await requestConfirmation({
      title: 'Conferma eliminazione',
      description: deleteConfirmMessage,
      confirmLabel: 'Elimina',
    })
    if (!confirmed) return

    try {
      await mutations.remove.mutateAsync(id)
      if (editingId === id) resetForm()
    } catch (err) {
      form.setError('root', { message: getApiErrorMessage(err) })
    }
  }

  const isSaving = mutations.create.isPending || mutations.update.isPending

  return { editingId, startEdit, resetForm, onSubmit, handleDelete, isSaving }
}

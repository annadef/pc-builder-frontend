/**
 * Layout riutilizzabile per pagine admin CRUD con form laterale e tabella dati.
 * Fornisce shell, azioni riga e componenti condivisi per categorie e componenti.
 */
import { Loader2Icon, PencilIcon, PlusIcon, Trash2Icon, XIcon } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import type { FieldValues, UseFormReturn } from 'react-hook-form'

import { InlineAlert } from '@/components/ui/alert'
import { DataTable } from '@/components/ui/data-table'
import { Button, buttonDestructiveBrickClassName } from '@/components/ui/button'
import { FieldError } from '@/components/ui/field'
import { Skeleton } from '@/components/ui/skeleton'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export const adminResourceFormId = 'admin-resource-form'

type AdminResourcePageProps = {
  title: string
  description: string
  banner?: ReactNode
  form: ReactNode
  table: ReactNode
}

export function AdminResourcePage({
  title,
  description,
  banner,
  form,
  table,
}: AdminResourcePageProps) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {banner}
      {form}
      {table}
    </div>
  )
}

type AdminFormShellProps<TForm extends FieldValues> = {
  form: UseFormReturn<TForm>
  onSubmit: (values: TForm) => void | Promise<void>
  children: ReactNode
  actions: ReactNode
  rootError?: string
}

export function AdminFormShell<TForm extends FieldValues>({
  form,
  onSubmit,
  children,
  actions,
  rootError,
}: AdminFormShellProps<TForm>) {
  return (
    <form
      id={adminResourceFormId}
      onSubmit={form.handleSubmit(onSubmit)}
      className="grid scroll-mt-6 gap-4 rounded-xl border-2 border-black/10 bg-card p-5 shadow-brick-sm sm:grid-cols-2"
    >
      {children}
      <div className="flex flex-wrap gap-2 sm:col-span-2">{actions}</div>
      <FieldError className="sm:col-span-2">{rootError}</FieldError>
    </form>
  )
}

type AdminFormActionsProps = {
  editingId: number | null
  isSaving: boolean
  onCancel: () => void
  createLabel: string
  updateLabel: string
  disabled?: boolean
}

export function AdminFormActions({
  editingId,
  isSaving,
  onCancel,
  createLabel,
  updateLabel,
  disabled = false,
}: AdminFormActionsProps) {
  return (
    <>
      <Button type="submit" variant="brick" disabled={isSaving || disabled}>
        {isSaving ? (
          <Loader2Icon className="animate-spin" />
        ) : editingId ? (
          <PencilIcon />
        ) : (
          <PlusIcon />
        )}
        {editingId ? updateLabel : createLabel}
      </Button>
      {editingId ? (
        <Button
          type="button"
          variant="brick-outline"
          onClick={onCancel}
          className={buttonDestructiveBrickClassName}
        >
          <XIcon />
          Annulla
        </Button>
      ) : null}
    </>
  )
}

type AdminRowActionsProps = {
  onEdit: () => void
  onDelete: () => void
  deleteDisabled?: boolean
  deleteDisabledReason?: string
}

export function AdminRowActions({
  onEdit,
  onDelete,
  deleteDisabled = false,
  deleteDisabledReason,
}: AdminRowActionsProps) {
  const [deleteHintOpen, setDeleteHintOpen] = useState(false)

  const handleDeleteClick = () => {
    if (deleteDisabled) {
      setDeleteHintOpen(true)
      return
    }

    setDeleteHintOpen(false)
    onDelete()
  }

  const deleteButton = (
    <Button
      type="button"
      size="icon"
      variant="brick-outline"
      onClick={handleDeleteClick}
      aria-label="Elimina"
      className={buttonDestructiveBrickClassName}
    >
      <Trash2Icon />
    </Button>
  )

  return (
    <div className="flex gap-2">
      <Button
        type="button"
        size="icon"
        variant="brick-outline"
        onClick={onEdit}
        aria-label="Modifica"
      >
        <PencilIcon />
      </Button>
      {deleteDisabled && deleteDisabledReason ? (
        <Tooltip open={deleteHintOpen} onOpenChange={setDeleteHintOpen}>
          <TooltipTrigger render={deleteButton} />
          <TooltipContent
            side="top"
            className="w-auto max-w-none border-0 bg-transparent p-0 text-inherit shadow-none ring-0"
          >
            <InlineAlert message={deleteDisabledReason} className="max-w-52" />
          </TooltipContent>
        </Tooltip>
      ) : (
        deleteButton
      )}
    </div>
  )
}

type AdminResourceTableProps = {
  isLoading: boolean
  isError: boolean
  errorMessage: string
  headers: ReactNode[]
  children: ReactNode
  footer?: ReactNode
}

export function AdminResourceTable({
  isLoading,
  isError,
  errorMessage,
  headers,
  children,
  footer,
}: AdminResourceTableProps) {
  if (isLoading) {
    return <Skeleton className="h-48 rounded-xl" />
  }

  if (isError) {
    return <InlineAlert message={errorMessage} />
  }

  return (
    <>
      <DataTable headers={headers}>{children}</DataTable>
      {footer}
    </>
  )
}

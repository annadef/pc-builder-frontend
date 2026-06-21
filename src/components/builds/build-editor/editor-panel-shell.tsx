/**
 * Guscio condiviso per i pannelli dell'editor di configurazione in StackPC.
 * Fornisce varianti card/muted, stati vuoto e caricamento riutilizzabili.
 */
import { Loader2Icon } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export const editorPanelClass = cn(
  'rounded-xl border-2 border-black/10 bg-card shadow-brick-sm dark:border-white/12',
)

export const editorPanelInsetClass = cn(
  'border-black/10 dark:border-white/10',
)

const editorEmptyStateClass = cn(
  editorPanelClass,
  'flex min-h-64 flex-col items-center justify-center gap-3 p-8 text-center',
)

type EditorPanelShellProps = {
  variant?: 'card' | 'muted'
  className?: string
  children: ReactNode
}

export function EditorPanelShell({
  variant = 'card',
  className,
  children,
}: EditorPanelShellProps) {
  return (
    <div
      className={cn(
        editorPanelClass,
        'space-y-3 p-4',
        variant === 'muted' && 'border-dashed',
        className,
      )}
    >
      {children}
    </div>
  )
}

type EditorPanelLoadingProps = {
  message: string
  className?: string
}

export function EditorPanelLoading({ message, className }: EditorPanelLoadingProps) {
  return (
    <EditorPanelShell variant="muted" className={cn('flex items-center gap-2', className)}>
      <Loader2Icon className="size-4 shrink-0 animate-spin" />
      {message}
    </EditorPanelShell>
  )
}

type EditorEmptyStateProps = {
  icon: LucideIcon
  title: string
  description: string
  className?: string
}

export function EditorEmptyState({
  icon: Icon,
  title,
  description,
  className,
}: EditorEmptyStateProps) {
  return (
    <div className={cn(editorEmptyStateClass, className)}>
      <div className="flex size-12 items-center justify-center rounded-full border-2 border-black/10 bg-muted/50 dark:border-white/12 dark:bg-muted/40">
        <Icon className="size-5 text-muted-foreground" strokeWidth={2} />
      </div>
      <div className="max-w-xs space-y-1">
        <p className="font-semibold text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}

/**
 * Card compatta per mostrare una singola statistica nella dashboard utente.
 * Combina icona, etichetta e valore numerico nello stile visivo StackPC.
 */
import type { LucideIcon } from 'lucide-react'

import { shellBrandAccentClass, shellContentCardClass } from '@/components/layout/shell-styles'
import { cn } from '@/lib/utils'

type DashboardStatCardProps = {
  label: string
  value: number | string
  icon: LucideIcon
  className?: string
}

export function DashboardStatCard({
  label,
  value,
  icon: Icon,
  className,
}: DashboardStatCardProps) {
  return (
    <div className={cn('flex w-full flex-col', shellContentCardClass, className)}>
      <div className="flex items-center gap-3 px-4 py-3">
        <div
          className={cn(
            'flex size-9 shrink-0 items-center justify-center rounded-lg border-2 shadow-brick-sm',
            shellBrandAccentClass,
          )}
        >
          <Icon className="size-4" aria-hidden />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground">{label}</p>
          <p className="text-xl font-bold tabular-nums text-foreground">{value}</p>
        </div>
      </div>
    </div>
  )
}

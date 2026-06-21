/**
 * Badge che indica lo stato di una configurazione (completa o salvata).
 * Traduce lo stato backend in una variante visiva del primitivo Badge.
 */
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type BuildStatusBadgeProps = {
  status: string
  label: string
  className?: string
}

function statusVariant(status: string) {
  if (status === 'complete') {
    return 'buildComplete' as const
  }

  return 'buildSaved' as const
}

export function BuildStatusBadge({ status, label, className }: BuildStatusBadgeProps) {
  return (
    <Badge variant={statusVariant(status)} className={cn('shrink-0', className)}>
      {label}
    </Badge>
  )
}

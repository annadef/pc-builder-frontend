/**
 * Callout centrato con icona per stati vuoti o inviti all'azione.
 * Usato quando mancano dati (es. nessuna build) o serve guidare l'utente.
 */
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { shellPanelCalloutClass } from '@/components/layout/shell-styles'
import { cn } from '@/lib/utils'

type PanelCalloutProps = {
  title: string
  description?: string
  icon: LucideIcon
  children?: ReactNode
  className?: string
}

export function PanelCallout({
  title,
  description,
  icon: Icon,
  children,
  className,
}: PanelCalloutProps) {
  return (
    <div className={cn(shellPanelCalloutClass, className)}>
      <Icon className="mx-auto size-8 text-muted-foreground" aria-hidden />
      <p className="mt-4 font-bold">{title}</p>
      {description ? (
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      ) : null}
      {children ? (
        <div className="mt-4 flex flex-wrap justify-center gap-3">{children}</div>
      ) : null}
    </div>
  )
}

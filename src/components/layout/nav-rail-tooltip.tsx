/**
 * Tooltip stilizzato per le icone della rail di navigazione laterale.
 * Applica lo stile superficie brick di StackPC al contenuto del tooltip.
 */
import type { ReactElement } from 'react'

import { shellSurfaceClass } from '@/components/layout/shell-styles'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

type NavRailTooltipProps = {
  label: string
  side?: 'top' | 'right' | 'bottom' | 'left'
  children: ReactElement
}

export function NavRailTooltip({ label, side = 'right', children }: NavRailTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent
        side={side}
        className={cn(
          shellSurfaceClass,
          'rounded-xl border-2 border-black/10 bg-card px-2.5 py-1 text-xs font-semibold text-foreground shadow-brick-sm dark:border-white/12',
        )}
      >
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

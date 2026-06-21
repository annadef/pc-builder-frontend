/**
 * Badge di sezione con varianti brand ed eyebrow per titoli e etichette contestuali.
 * Wrapper semplificato del primitivo Badge per intestazioni di pagina e hero.
 */
import type { ReactNode } from 'react'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type SectionBadgeProps = {
  children: ReactNode
  variant?: 'brand' | 'eyebrow'
  className?: string
}

export function SectionBadge({
  children,
  variant = 'brand',
  className,
}: SectionBadgeProps) {
  return (
    <Badge variant={variant} className={cn(className)}>
      {children}
    </Badge>
  )
}

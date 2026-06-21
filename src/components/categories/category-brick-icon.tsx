/**
 * Icona stile mattoncino LEGO per rappresentare visivamente una categoria componenti.
 * Usata negli slot dashboard, nelle card catalogo e nella rail dell'editor.
 */
import type { LucideIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

type CategoryBrickIconProps = {
  Icon: LucideIcon
  colorClass: string
  studClass: string
  filled?: boolean
  emphasis?: 'full' | 'soft'
  size?: 'sm' | 'slot'
  className?: string
}

export function CategoryBrickIcon({
  Icon,
  colorClass,
  studClass,
  filled = true,
  emphasis = 'full',
  size = 'slot',
  className,
}: CategoryBrickIconProps) {
  const isSmall = size === 'sm'
  const softTone = emphasis === 'soft' && filled

  return (
    <div
      className={cn(
        'relative flex flex-col items-center justify-end rounded-lg border-2 border-black/10 shadow-brick dark:border-white/15',
        isSmall ? 'size-11 pb-1.5' : 'h-24 w-full pb-2.5',
        filled ? colorClass : 'bg-brick-empty',
        softTone && 'dark:saturate-[0.82] dark:brightness-[0.94]',
        className,
      )}
    >
      <div className="absolute -top-2 flex gap-1.5">
        <span
          className={cn(
            'rounded-full border border-black/10 dark:border-white/15',
            isSmall ? 'size-1.5' : 'size-2.5',
            studClass,
            softTone && 'dark:saturate-[0.82] dark:brightness-[0.94]',
          )}
        />
        <span
          className={cn(
            'rounded-full border border-black/10 dark:border-white/15',
            isSmall ? 'size-1.5' : 'size-2.5',
            studClass,
            softTone && 'dark:saturate-[0.82] dark:brightness-[0.94]',
          )}
        />
      </div>
      <Icon
        className={cn(
          isSmall ? 'size-5' : 'size-9',
          filled ? 'text-white drop-shadow-sm' : 'text-muted-foreground',
        )}
      />
    </div>
  )
}

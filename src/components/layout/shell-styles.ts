/**
 * Classi Tailwind condivise per lo stile visivo del guscio applicativo StackPC.
 * Definisce card, pill, superfici hero e token di bordo/ombra usati nel layout.
 */
import { cn } from '@/lib/utils'

const shellPanelBorderClass =
  'rounded-xl border-2 border-black/10 bg-card dark:border-white/12'

export const shellContentCardClass = cn(shellPanelBorderClass, 'shadow-brick')

export const shellBrandAccentClass =
  'border-brick-brand/25 bg-brick-brand/10 text-brick-brand dark:border-brick-brand/35 dark:bg-brick-brand/15'

const shellBackgroundHoleClass = 'bg-transparent app-background-hole'

export const shellHeroHoleClass = cn(
  shellBackgroundHoleClass,
  'overflow-hidden rounded-[1.75rem] border-2 border-border shadow-brick md:rounded-[2.25rem]',
  'dark:border-[color-mix(in_oklch,var(--card),white_14%)] dark:shadow-[4px_4px_0_0_rgb(0_0_0/0.34)]',
)

export const shellPanelCalloutClass =
  'rounded-xl border-2 border-dashed border-black/10 bg-muted/30 p-8 text-center dark:border-white/12'

export const shellSurfaceClass = cn(
  shellPanelBorderClass,
  'rounded-2xl shadow-brick',
)

export const shellPillClass = cn(
  shellPanelBorderClass,
  'rounded-full shadow-brick transition-shadow duration-300 hover:shadow-brick-hover',
)

export const shellPillPaddingClass = 'gap-1 p-1.5 md:gap-1.5 md:p-2'

const shellLayoutHorizontalInsetClass = 'px-4 md:px-6'

const shellLayoutWidthClass = 'mx-auto w-full max-w-6xl'

export const shellLayoutContentTrackClass = cn(
  shellLayoutWidthClass,
  shellLayoutHorizontalInsetClass,
)

export const shellLayoutColumnClass = cn(
  shellLayoutContentTrackClass,
  'py-4 md:py-6 pb-24 md:pb-6',
)

export const shellContentPlateClass = cn(
  shellPanelBorderClass,
  'rounded-3xl p-4 shadow-brick md:p-6',
)

const shellNavActiveClass =
  'border-black/15 bg-brick-yellow text-brick-yellow-foreground shadow-brick-sm dark:border-white/15'

export const shellNavActiveAdminClass =
  'border-black/15 bg-foreground text-background shadow-brick-sm'

export function shellNavIconClass(active: boolean, activeClass?: string) {
  return cn(
    'inline-flex size-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold md:size-11',
    'transition-all duration-200 hover:scale-105 active:scale-95',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    active
      ? cn(activeClass ?? shellNavActiveClass)
      : 'border-transparent text-muted-foreground hover:border-black/5 hover:bg-muted hover:text-foreground dark:hover:border-white/10 dark:hover:bg-muted/80 dark:hover:text-foreground',
  )
}

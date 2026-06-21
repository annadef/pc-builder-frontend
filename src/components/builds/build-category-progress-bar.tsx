/**
 * Barra di avanzamento che mostra quante categorie sono state compilate nella build.
 * Usata nell'editor per dare un feedback rapido sulla completezza della configurazione.
 */
import type { BuildCategoryView } from '@/features/categories/categories.view'
import { getCategoryFillProgress } from '@/lib/build-items'
import { cn } from '@/lib/utils'

type BuildCategoryProgressBarProps = {
  categories: BuildCategoryView[]
  filledSlugs: ReadonlySet<string>
  className?: string
}

export function BuildCategoryProgressBar({
  categories,
  filledSlugs,
  className,
}: BuildCategoryProgressBarProps) {
  if (!categories.length) {
    return null
  }

  const { filledCount, totalCount, progressPercent } = getCategoryFillProgress(
    categories,
    filledSlugs,
  )

  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
          Categorie configurate
        </span>
        <span className="text-xs font-bold tabular-nums text-foreground">
          {filledCount}/{totalCount}
        </span>
      </div>
      <div
        className="h-2.5 overflow-hidden rounded-full border-2 border-black/10 bg-muted/40 dark:border-white/10"
        role="progressbar"
        aria-valuenow={filledCount}
        aria-valuemin={0}
        aria-valuemax={totalCount}
        aria-label={`${filledCount} categorie su ${totalCount} configurate`}
      >
        <div
          className="h-full rounded-full bg-brick-brand transition-[width] duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  )
}

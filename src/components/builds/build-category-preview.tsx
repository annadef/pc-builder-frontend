/**
 * Anteprima compatta delle categorie compilate mostrata nelle card delle build.
 * Visualizza pallini colorati per ogni slot categoria con conteggio compilati/totali.
 */
import type { BuildCategoryView } from '@/features/categories/categories.view'
import { getCategoryFillProgress } from '@/lib/build-items'
import { cn } from '@/lib/utils'

type BuildCategoryPreviewProps = {
  categories: BuildCategoryView[]
  filledSlugs: Set<string>
  className?: string
}

export function BuildCategoryPreview({
  categories,
  filledSlugs,
  className,
}: BuildCategoryPreviewProps) {
  if (!categories.length) {
    return null
  }

  const { filledCount, totalCount } = getCategoryFillProgress(categories, filledSlugs)

  return (
    <div
      className={cn('flex items-center gap-2', className)}
      aria-label={`${filledCount} categorie su ${totalCount} configurate`}
    >
      <div className="flex flex-wrap gap-1">
        {Array.from({ length: totalCount }).map((_, index) => (
          <span
            key={index}
            aria-hidden
            className={cn(
              'size-2.5 rounded-sm border border-black/10 dark:border-white/10',
              index < filledCount ? 'bg-brick-brand' : 'bg-brick-empty',
            )}
          />
        ))}
      </div>
      <span className="text-[10px] font-medium tabular-nums text-muted-foreground">
        {filledCount}/{totalCount}
      </span>
    </div>
  )
}

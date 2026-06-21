/**
 * Griglia delle categorie hardware nella dashboard, con slot cliccabili verso l'editor.
 * Adatta il contenuto se l'utente è autenticato o ospite e gestisce stati di caricamento.
 */
import { CategorySlot } from '@/components/categories/category-slot'
import { SectionBadge } from '@/components/layout/section-badge'
import { shellContentCardClass } from '@/components/layout/shell-styles'
import { Skeleton } from '@/components/ui/skeleton'
import type { BuildCategoryView } from '@/features/categories/categories.view'
import { cn } from '@/lib/utils'

const categoryGridClass = 'grid min-w-0 grid-cols-2 gap-3 lg:grid-cols-4'

type WorkbenchPanelProps = {
  isAuthenticated: boolean
  categories?: BuildCategoryView[]
  isLoading?: boolean
  isError?: boolean
  className?: string
}

export function WorkbenchPanel({
  isAuthenticated,
  categories,
  isLoading = false,
  isError = false,
  className,
}: WorkbenchPanelProps) {
  return (
    <div className={cn(shellContentCardClass, 'workbench-panel overflow-hidden p-4 md:p-6', className)}>
      <div className="workbench-panel__header mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 dark:border-white/10">
        <SectionBadge variant="eyebrow">Categorie hardware</SectionBadge>
        {categories?.length ? (
          <p className="text-xs font-medium text-muted-foreground">
            {categories.length} categorie nel catalogo
          </p>
        ) : null}
      </div>

      {isLoading ? (
        <div className={categoryGridClass}>
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="flex w-full flex-col items-center gap-2 p-2">
              <Skeleton className="h-24 w-full rounded-lg" />
              <Skeleton className="h-3 w-10" />
              <Skeleton className="h-2.5 w-16" />
            </div>
          ))}
        </div>
      ) : isError || !categories?.length ? (
        <p className="text-center text-sm text-muted-foreground">
          Impossibile caricare le categorie dal server.
        </p>
      ) : (
        <div className={categoryGridClass}>
          {categories.map((category) => (
            <CategorySlot
              key={category.slug}
              category={category}
              isAuthenticated={isAuthenticated}
            />
          ))}
        </div>
      )}

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Seleziona una categoria per aprire il configuratore su quella sezione.
      </p>
    </div>
  )
}

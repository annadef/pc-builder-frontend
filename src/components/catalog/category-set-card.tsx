/**
 * Card catalogo per una singola categoria hardware con CTA verso l'editor.
 * Presenta icona, nome e pulsante per iniziare una configurazione da quella categoria.
 */
import { Link } from 'react-router'
import { WrenchIcon } from 'lucide-react'

import { CategoryBrickIcon } from '@/components/categories/category-brick-icon'
import { shellContentCardClass } from '@/components/layout/shell-styles'
import { Button } from '@/components/ui/button'
import type { BuildCategoryView } from '@/features/categories/categories.view'
import { getEditorNavigation } from '@/lib/build-editor-routes'
import { cn } from '@/lib/utils'

type CategorySetCardProps = {
  category: BuildCategoryView
  isAuthenticated: boolean
}

export function CategorySetCard({ category, isAuthenticated }: CategorySetCardProps) {
  const { name, shortLabel, colorClass, slug } = category
  const { to, state } = getEditorNavigation(isAuthenticated, slug)

  return (
    <article className={cn('flex flex-col overflow-hidden', shellContentCardClass)}>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start gap-3">
          <CategoryBrickIcon
            Icon={category.Icon}
            colorClass={colorClass}
            studClass={category.studClass}
            size="sm"
          />
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
              {shortLabel}
            </p>
            <h3 className="font-bold leading-tight">{name}</h3>
          </div>
        </div>

        <p className="flex-1 text-sm text-muted-foreground">
          Seleziona i componenti {name.toLowerCase()} compatibili con il resto della configurazione.
        </p>

        <Button
          render={<Link to={to} state={state} />}
          nativeButton={false}
          variant="brick"
          className="w-full"
        >
          <WrenchIcon />
          Apri nel configuratore
        </Button>
      </div>
    </article>
  )
}

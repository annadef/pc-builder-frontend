/**
 * Slot cliccabile di una categoria hardware nella griglia workbench della dashboard.
 * Porta all'editor con la categoria preselezionata, gestendo utenti ospiti e autenticati.
 */
import { Link } from 'react-router'

import { CategoryBrickIcon } from '@/components/categories/category-brick-icon'
import type { BuildCategoryView } from '@/features/categories/categories.view'
import { getEditorNavigation } from '@/lib/build-editor-routes'
import { cn } from '@/lib/utils'

type CategorySlotProps = {
  category: BuildCategoryView
  filled?: boolean
  className?: string
  isAuthenticated: boolean
}

export function CategorySlot({
  category,
  filled = false,
  className,
  isAuthenticated,
}: CategorySlotProps) {
  const { shortLabel, name, slug } = category
  const { to, state } = getEditorNavigation(isAuthenticated, slug)

  return (
    <Link
      to={to}
      state={state}
      className={cn(
        'group flex h-full w-full min-w-0 flex-col items-center gap-2 rounded-xl p-2 no-underline text-inherit outline-none transition-all',
        'hover:translate-x-0.5 hover:translate-y-0.5',
        'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        className,
      )}
      aria-label={`Inizia da ${name}`}
    >
      <CategoryBrickIcon
        Icon={category.Icon}
        colorClass={category.colorClass}
        studClass={category.studClass}
        filled={filled}
        emphasis="soft"
        className="w-full transition-shadow group-hover:shadow-brick-hover"
      />
      <div className="w-full text-center">
        <p className="text-xs font-bold tracking-wide uppercase">{shortLabel}</p>
        <p className="text-[10px] leading-tight text-muted-foreground">{name}</p>
      </div>
    </Link>
  )
}

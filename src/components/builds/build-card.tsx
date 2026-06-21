/**
 * Card riassuntiva di una configurazione salvata con link all'editor.
 * Mostra nome, stato, numero componenti e anteprima categorie compilate.
 */
import { Link } from 'react-router'

import { BuildCategoryPreview } from '@/components/builds/build-category-preview'
import { BuildStatusBadge } from '@/components/builds/build-status-badge'
import type { Build } from '@/features/builds/builds.type'
import type { BuildCategoryView } from '@/features/categories/categories.view'
import { getFilledCategorySlugs } from '@/lib/build-items'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type BuildCardProps = {
  build: Build
  variant?: 'brick' | 'plain'
  categories?: BuildCategoryView[]
}

export function BuildCard({ build, variant = 'brick', categories }: BuildCardProps) {
  const itemLabel = build.items?.length === 1 ? 'componente' : 'componenti'
  const filledSlugs = getFilledCategorySlugs(build.items, categories)

  return (
    <Link to={`/builds/${build.id}`} className="block no-underline">
      <Card
        size="sm"
        className={cn(
          variant === 'brick' &&
            'border-2 border-black/10 shadow-brick transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-brick-hover',
          variant === 'plain' && 'transition-colors hover:bg-muted/50',
        )}
      >
        <CardHeader className="gap-2">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="min-w-0 flex-1">{build.name}</CardTitle>
            <BuildStatusBadge status={build.status} label={build.status_label} />
          </div>
          {categories?.length ? (
            <BuildCategoryPreview categories={categories} filledSlugs={filledSlugs} />
          ) : (
            <CardDescription>{build.status_label}</CardDescription>
          )}
        </CardHeader>
        <CardContent className="flex items-center justify-between gap-2 text-sm">
          <span className="text-muted-foreground">
            {build.total_watt} W · {build.items?.length ?? 0} {itemLabel}
          </span>
          <span className={cn('tabular-nums', variant === 'brick' ? 'font-bold' : 'font-semibold')}>
            € {build.total_price}
          </span>
        </CardContent>
      </Card>
    </Link>
  )
}

/**
 * Pagina per confrontare due configurazioni salvate lato a lato.
 * Consente di selezionare due build e visualizzare differenze di componenti e prezzi.
 */
import { GitCompareArrowsIcon } from 'lucide-react'
import { useState } from 'react'

import { InlineAlert } from '@/components/ui/alert'
import { DataTable, DataTableCell, DataTableRow } from '@/components/ui/data-table'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useCompareBuilds } from '@/features/builds/builds.mutations'
import { useBuilds } from '@/features/builds/builds.queries'
import type { CompareBuildsResponse } from '@/features/builds/builds.type'
import { getCategoryTheme } from '@/features/categories/categories.view'
import { getApiErrorMessage } from '@/lib/api-error'
import { cn } from '@/lib/utils'

const ComparePage = () => {
  const { data: builds, isLoading } = useBuilds()
  const compareBuilds = useCompareBuilds()
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [result, setResult] = useState<CompareBuildsResponse | null>(null)

  const canCompare = selectedIds.length === 2

  const toggleBuild = (id: number) => {
    setResult(null)
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((x) => x !== id)
      }
      if (prev.length >= 2) {
        return prev
      }
      return [...prev, id]
    })
  }

  const handleCompare = async () => {
    if (!canCompare) {
      return
    }

    setResult(null)
    const data = await compareBuilds.mutateAsync({
      build_ids: [selectedIds[0], selectedIds[1]],
    })
    setResult(data)
  }

  if (isLoading) {
    return <Skeleton className="h-64 rounded-xl" />
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Confronta configurazioni</h1>
        <p className="text-sm text-muted-foreground">
          Seleziona due configurazioni per confrontare componenti e prezzi per categoria.
        </p>
      </div>

      {!builds?.length ? (
        <p className="text-sm text-muted-foreground">Non hai configurazioni da confrontare.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {builds.map((build) => {
            const checked = selectedIds.includes(build.id)
            const selectionLocked = selectedIds.length >= 2 && !checked
            return (
              <li key={build.id}>
                <button
                  type="button"
                  onClick={() => toggleBuild(build.id)}
                  disabled={selectionLocked}
                  className={cn(
                    'w-full rounded-xl border-2 p-4 text-left transition-all',
                    checked
                      ? 'border-brick-yellow bg-brick-yellow/20 shadow-brick-sm'
                      : 'border-black/10 hover:shadow-brick-sm',
                    selectionLocked && 'cursor-not-allowed opacity-50 hover:shadow-none',
                  )}
                >
                  <p className="font-semibold">{build.name}</p>
                  <p className="text-sm text-muted-foreground">
                    € {build.total_price} · {build.total_watt} W · {build.items?.length ?? 0} componenti
                  </p>
                </button>
              </li>
            )
          })}
        </ul>
      )}

      <Button
        type="button"
        variant="brick"
        disabled={!canCompare || compareBuilds.isPending}
        onClick={handleCompare}
      >
        <GitCompareArrowsIcon />
        Confronta ({selectedIds.length}/2)
      </Button>

      <InlineAlert
        message={
          compareBuilds.error ? getApiErrorMessage(compareBuilds.error) : null
        }
      />

      {result ? (
        <DataTable
          headers={[
            'Categoria',
            ...result.builds.map((build) => (
              <span key={build.id}>
                {build.name}
                <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                  € {build.total_price} · {build.total_watt} W
                </span>
              </span>
            )),
          ]}
          headerLabels={['Categoria', ...result.builds.map((build) => build.name)]}
        >
          {result.categories.map((categorySlug) => {
            const theme = getCategoryTheme(categorySlug)
            return (
              <DataTableRow key={categorySlug}>
                <DataTableCell>
                  <span
                    className={cn(
                      'inline-flex rounded px-2 py-0.5 text-xs font-bold uppercase',
                      theme.colorClass,
                      'text-white',
                    )}
                  >
                    {categorySlug}
                  </span>
                </DataTableCell>
                {result.builds.map((build) => {
                  const lines = build.items_by_category[categorySlug] ?? []
                  return (
                    <DataTableCell key={build.id} className="align-top">
                      {lines.length === 0 ? (
                        <span className="text-muted-foreground">—</span>
                      ) : (
                        <ul className="space-y-1">
                          {lines.map((line) => (
                            <li key={`${line.component_id}-${line.quantity}`}>
                              <p className="font-medium">{line.name}</p>
                              <p className="text-xs text-muted-foreground">
                                € {line.line_price}
                                {line.unit_watt != null ? ` · ${line.unit_watt} W` : ''}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </DataTableCell>
                  )
                })}
              </DataTableRow>
            )
          })}
        </DataTable>
      ) : null}
    </div>
  )
}

export default ComparePage

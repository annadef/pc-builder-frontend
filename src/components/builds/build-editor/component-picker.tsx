/**
 * Pannello di ricerca e selezione dei componenti compatibili per la categoria scelta.
 * Gestisce quantità, filtri e caricamento dal catalogo hardware di StackPC.
 */
import { MinusIcon, PlusIcon, SearchIcon } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Alert, AlertDescription, InlineAlert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { useCompatibleComponents, useComponents } from '@/features/components/components.queries'
import type { BuildCategoryView } from '@/features/categories/categories.view'
import type { Component } from '@/features/components/components.type'
import { getApiErrorMessage } from '@/lib/api-error'
import { clampItemQuantity, getMaxQuantityForCategory, getQuantityLabel } from '@/features/builds/build-quantity'
import { editorPanelClass, editorPanelInsetClass } from '@/components/builds/build-editor/editor-panel-shell'
import { cn } from '@/lib/utils'

const SEARCH_DEBOUNCE_MS = 400

function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedValue(value), delayMs)

    return () => {
      window.clearTimeout(timer)
    }
  }, [value, delayMs])

  return debouncedValue
}

type ComponentPickerProps = {
  buildId: number | null
  categorySlug: string
  categoryName: string
  categories?: BuildCategoryView[]
  selectedComponentId?: number
  selectedQuantity?: number
  quantityEnabled?: boolean
  onSelect: (component: Component) => void
  onDeselect?: () => void
  onQuantityChange?: (quantity: number) => void
  className?: string
}

export function ComponentPicker({
  buildId,
  categorySlug,
  categoryName,
  categories,
  selectedComponentId,
  selectedQuantity = 1,
  quantityEnabled = false,
  onSelect,
  onDeselect,
  onQuantityChange,
  className,
}: ComponentPickerProps) {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebouncedValue(search, SEARCH_DEBOUNCE_MS)
  const maxQuantity = getMaxQuantityForCategory(categorySlug, categories)
  const isNewBuild = buildId === null

  const compatibleQuery = useCompatibleComponents(
    buildId ?? 0,
    categorySlug,
    !isNewBuild,
  )
  const listQuery = useComponents(
    {
      category_slug: categorySlug,
      q: debouncedSearch || undefined,
      per_page: 50,
    },
    isNewBuild,
  )

  const activeQuery = isNewBuild ? listQuery : compatibleQuery
  const components = isNewBuild
    ? (listQuery.data?.data ?? [])
    : (compatibleQuery.data?.results ?? [])
  const isSearchPending = isNewBuild && search !== debouncedSearch

  return (
    <div className={cn(editorPanelClass, 'flex flex-col lg:min-h-0 lg:flex-1', className)}>
      <div className={cn('border-b p-4', editorPanelInsetClass)}>
        <h3 className="font-bold">{categoryName}</h3>
        {!isNewBuild ? (
          <p className="text-sm text-muted-foreground">
            Componenti compatibili con la configurazione corrente
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Catalogo componenti — compatibilità aggiornata in tempo reale
          </p>
        )}
        {isNewBuild ? (
          <div className="relative mt-3">
            <SearchIcon className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cerca per nome, brand, SKU..."
              className="pl-9"
            />
          </div>
        ) : null}
        {quantityEnabled && selectedComponentId && onQuantityChange ? (
          <div className="mt-3 flex flex-col gap-3 rounded-lg border border-black/10 bg-muted/20 px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium">{getQuantityLabel(categorySlug, categories)}</p>
              <p className="text-xs text-muted-foreground">
                Prezzo e watt moltiplicati per la quantità scelta.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 sm:justify-end">
              <Button
                type="button"
                variant="brick-outline"
                className="size-9 px-0"
                disabled={selectedQuantity <= 1}
                aria-label="Diminuisci quantità"
                onClick={() =>
                  onQuantityChange(clampItemQuantity(categorySlug, selectedQuantity - 1, categories))
                }
              >
                <MinusIcon className="size-4" />
              </Button>
              <span className="min-w-8 text-center text-sm font-bold tabular-nums">
                {selectedQuantity}
              </span>
              <Button
                type="button"
                variant="brick-outline"
                className="size-9 px-0"
                disabled={selectedQuantity >= maxQuantity}
                aria-label="Aumenta quantità"
                onClick={() =>
                  onQuantityChange(clampItemQuantity(categorySlug, selectedQuantity + 1, categories))
                }
              >
                <PlusIcon className="size-4" />
              </Button>
            </div>
          </div>
        ) : null}
      </div>

      <div className="max-h-96 overflow-y-auto p-2 lg:max-h-none lg:min-h-0 lg:flex-1">
        {activeQuery.isLoading || isSearchPending ? (
          <div className="space-y-2 p-2">
            <Skeleton className="h-16 rounded-lg" />
            <Skeleton className="h-16 rounded-lg" />
            <Skeleton className="h-16 rounded-lg" />
          </div>
        ) : activeQuery.isError ? (
          <InlineAlert
            className="m-2"
            message={getApiErrorMessage(activeQuery.error, 'Errore nel caricamento componenti.')}
          />
        ) : components.length === 0 ? (
          <p className="p-4 text-sm text-muted-foreground">Nessun componente disponibile.</p>
        ) : (
          <ul className="space-y-2">
            {components.map((component) => {
              const isSelected = component.id === selectedComponentId
              const compat = component.compatibility

              return (
                <li key={component.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      if (isSelected) {
                        onDeselect?.()
                        return
                      }
                      onSelect(component)
                    }}
                    className={cn(
                      'w-full rounded-lg border-2 p-3 text-left transition-all',
                      isSelected
                        ? 'border-brick-yellow bg-brick-yellow/20 shadow-brick-sm'
                        : 'border-black/10 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-brick-sm',
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold leading-tight">{component.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {[component.brand, component.sku].filter(Boolean).join(' · ')}
                        </p>
                      </div>
                      <div className="shrink-0 text-right text-sm">
                        <p className="font-semibold">€ {component.price}</p>
                        {component.watt != null ? (
                          <p className="text-xs text-muted-foreground">{component.watt} W</p>
                        ) : null}
                      </div>
                    </div>
                    {compat && compat.errors.length > 0 ? (
                      <Alert
                        variant="destructive"
                        className="mt-2 px-2 py-1.5 text-xs [&>svg]:size-3.5"
                      >
                        <AlertDescription>{compat.errors[0]}</AlertDescription>
                      </Alert>
                    ) : null}
                    {compat && compat.warnings.length > 0 ? (
                      <Alert
                        variant="warning"
                        className="mt-1 px-2 py-1.5 text-xs [&>svg]:size-3.5"
                      >
                        <AlertDescription>{compat.warnings[0]}</AlertDescription>
                      </Alert>
                    ) : null}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}

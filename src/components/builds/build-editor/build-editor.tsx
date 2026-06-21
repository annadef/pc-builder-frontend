/**
 * Editor principale per creare e modificare configurazioni PC in StackPC.
 * Coordina rail categorie, picker componenti, compatibilità, completezza e preventivi.
 */
import { Link } from 'react-router'
import { ArrowLeftIcon, Loader2Icon, MousePointerClickIcon, SaveIcon, Trash2Icon } from 'lucide-react'
import { useMemo, useRef } from 'react'

import { BuildCategoryProgressBar } from '@/components/builds/build-category-progress-bar'
import { BuildCompletenessPanel } from '@/components/builds/build-editor/build-completeness-panel'
import { CompatibilityPanel } from '@/components/builds/build-editor/compatibility-panel'
import { ComponentPicker } from '@/components/builds/build-editor/component-picker'
import { EditorCategoryRail } from '@/components/builds/build-editor/editor-category-rail'
import {
  EditorEmptyState,
  editorPanelClass,
  editorPanelInsetClass,
} from '@/components/builds/build-editor/editor-panel-shell'
import { QuotesPanel } from '@/components/builds/build-editor/quotes-panel'
import { useBuildEditorActions } from '@/features/builds/use-build-editor-actions'
import { useBuildEditorDraft } from '@/features/builds/use-build-editor-draft'
import { useBuildEditorInsights } from '@/features/builds/use-build-editor-insights'
import { Button, buttonDestructiveBrickClassName } from '@/components/ui/button'
import { InlineAlert } from '@/components/ui/alert'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { SectionBadge } from '@/components/layout/section-badge'
import { Skeleton } from '@/components/ui/skeleton'
import { useBuild } from '@/features/builds/builds.queries'
import { useBuildCategories } from '@/features/categories/categories.queries'
import { categorySupportsQuantity } from '@/features/builds/build-quantity'
import { hasDraftChanges } from '@/features/quotes/quote-build-sync'
import { cn } from '@/lib/utils'

type BuildEditorProps = {
  buildId: number | null
  initialCategorySlug?: string | null
}

export function BuildEditor({ buildId, initialCategorySlug }: BuildEditorProps) {
  const isNew = buildId === null

  const { data: build, isLoading: isBuildLoading, isError: isBuildError } = useBuild(
    buildId ?? 0,
  )
  const { data: categories, isLoading: categoriesLoading, isError: categoriesError } =
    useBuildCategories()

  const clearSaveErrorRef = useRef<() => void>(() => {})

  const draft = useBuildEditorDraft({
    build,
    isNew,
    initialCategorySlug,
    categories,
    onDraftChange: () => clearSaveErrorRef.current(),
  })

  const insights = useBuildEditorInsights({
    items: draft.items,
    componentMap: draft.componentMap,
    hydratedBuild: draft.hydratedBuild,
  })

  const actions = useBuildEditorActions({
    buildId,
    isNew,
    name: draft.name,
    items: draft.items,
    onUpdated: draft.applySavedBuild,
    onInsightsFromBuild: insights.applyFromBuild,
    onCompatibilityError: insights.setCompatibility,
  })

  clearSaveErrorRef.current = actions.clearSaveError

  const selectedCategory = categories?.find((c) => c.slug === draft.selectedSlug)
  const selectedComponent = draft.selectedSlug
    ? draft.filledBySlug.get(draft.selectedSlug)
    : undefined
  const selectedItem = selectedComponent
    ? draft.items.find((item) => item.component_id === selectedComponent.id)
    : undefined
  const selectedQuantity = selectedItem?.quantity ?? 1
  const filledCategorySlugs = useMemo(
    () => new Set(draft.filledBySlug.keys()),
    [draft.filledBySlug],
  )

  if (!isNew && isBuildLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-48 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    )
  }

  if (!isNew && isBuildError) {
    return (
      <div className="space-y-4">
        <InlineAlert message="Configurazione non trovata o non accessibile." />
        <Button render={<Link to="/builds" />} nativeButton={false} variant="brick-outline">
          <ArrowLeftIcon />
          Torna alle configurazioni
        </Button>
      </div>
    )
  }

  return (
    <>
      <EditorCategoryRail
        categories={categories}
        filledBySlug={draft.filledBySlug}
        quantitiesBySlug={draft.quantitiesBySlug}
        selectedSlug={draft.selectedSlug}
        onSelect={draft.setSelectedSlug}
        isLoading={categoriesLoading}
        isError={categoriesError}
      />

      <div className="space-y-6">
        <div className={editorPanelClass}>
          <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0 w-full space-y-4 sm:flex-1">
              <SectionBadge>StackPC · Configurazioni</SectionBadge>
              <Field className="max-w-md">
                <FieldLabel htmlFor="build-name">Nome configurazione</FieldLabel>
                <Input
                  id="build-name"
                  value={draft.name}
                  onChange={(e) => draft.setName(e.target.value)}
                  placeholder="Nuova configurazione"
                />
              </Field>
              {categories?.length ? (
                <BuildCategoryProgressBar
                  categories={categories}
                  filledSlugs={filledCategorySlugs}
                />
              ) : null}
            </div>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:shrink-0">
              {!isNew ? (
                <Button
                  type="button"
                  variant="brick-outline"
                  className={cn(buttonDestructiveBrickClassName, 'w-full sm:w-auto')}
                  disabled={actions.isDeleting}
                  onClick={actions.handleDelete}
                >
                  <Trash2Icon />
                  Elimina
                </Button>
              ) : null}
              <Button
                type="button"
                variant="brick"
                className="w-full sm:w-auto"
                disabled={actions.isSaving}
                onClick={actions.handleSave}
              >
                {actions.isSaving ? <Loader2Icon className="animate-spin" /> : <SaveIcon />}
                Salva configurazione
              </Button>
            </div>
          </div>

          <div
            className={cn(
              'grid gap-4 border-t p-4 sm:grid-cols-3 sm:divide-x',
              editorPanelInsetClass,
            )}
          >
            <div className="sm:px-4 sm:first:pl-0 sm:last:pr-0">
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Prezzo stimato
              </p>
              <p className="text-xl font-bold tabular-nums">€ {insights.displayTotals.totalPrice}</p>
            </div>
            <div className="sm:px-4">
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Consumo stimato
              </p>
              <p className="text-xl font-bold tabular-nums">{insights.displayTotals.totalWatt} W</p>
            </div>
            <div className="sm:px-4">
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Componenti selezionati
              </p>
              <p className="text-xl font-bold tabular-nums">{draft.mountedPieceCount}</p>
            </div>
          </div>
        </div>

        <InlineAlert message={actions.saveError} />
        <InlineAlert message={insights.previewError} />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col lg:h-full lg:min-h-0">
            {draft.selectedSlug && selectedCategory ? (
              <ComponentPicker
                buildId={buildId}
                categorySlug={draft.selectedSlug}
                categoryName={selectedCategory.name}
                categories={categories}
                selectedComponentId={selectedComponent?.id}
                selectedQuantity={selectedQuantity}
                quantityEnabled={
                  categorySupportsQuantity(draft.selectedSlug, categories) &&
                  Boolean(selectedComponent)
                }
                onSelect={draft.selectComponent}
                onDeselect={
                  selectedComponent ? () => draft.removeCategory(draft.selectedSlug) : undefined
                }
                onQuantityChange={(quantity) => {
                  if (!selectedComponent) return
                  draft.changeQuantity(draft.selectedSlug, selectedComponent.id, quantity)
                }}
              />
            ) : (
              <EditorEmptyState
                icon={MousePointerClickIcon}
                title="Seleziona una categoria"
                description="Scegli una categoria dal menu laterale per consultare il catalogo componenti."
                className="lg:flex-1"
              />
            )}
          </div>

          <div className="flex flex-col gap-4 lg:h-full lg:min-h-0 [&>*:last-child]:flex [&>*:last-child]:min-h-0 [&>*:last-child]:flex-1 [&>*:last-child]:flex-col [&>*:last-child]:overflow-y-auto">
            <CompatibilityPanel
              compatibility={insights.compatibility}
              isLoading={insights.isPreviewLoading}
            />
            <BuildCompletenessPanel
              completeness={insights.completeness}
              isLoading={insights.isPreviewLoading}
              onSelectCategory={draft.setSelectedSlug}
            />
          </div>
        </div>

        {buildId && build ? (
          <QuotesPanel
            buildId={buildId}
            config={{
              name: draft.name.trim() || 'Nuova configurazione',
              items: draft.items,
              total_price: insights.displayTotals.totalPrice,
              total_watt: insights.displayTotals.totalWatt,
            }}
            hasUnsavedChanges={hasDraftChanges(build, draft.name, draft.items)}
            onEnsureSaved={actions.handleSave}
          />
        ) : null}
      </div>
    </>
  )
}

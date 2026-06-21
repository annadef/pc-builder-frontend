/**
 * Rail verticale nell'editor che elenca le categorie di componenti e la selezione attiva.
 * Mostra quali slot sono compilati e consente di passare rapidamente tra le categorie.
 */
import type { ReactNode } from 'react'

import {
  RailIconLink,
  sideNavRailFixedClass,
  sideNavRailMobileClass,
} from '@/components/layout/side-nav-rail'
import { NavRailTooltip } from '@/components/layout/nav-rail-tooltip'
import { shellNavIconClass, shellPillClass, shellPillPaddingClass } from '@/components/layout/shell-styles'
import type { BuildCategoryView } from '@/features/categories/categories.view'
import type { Component } from '@/features/components/components.type'
import { backToBuildsNavItem } from '@/lib/app-navigation'
import { cn } from '@/lib/utils'

type EditorCategoryRailProps = {
  categories: BuildCategoryView[] | undefined
  filledBySlug: Map<string, Component>
  quantitiesBySlug?: Map<string, number>
  selectedSlug: string | null
  onSelect: (slug: string) => void
  isLoading?: boolean
  isError?: boolean
}

function CategoryRailButton({
  category,
  filled,
  quantity,
  selected,
  onSelect,
  tooltipSide,
}: {
  category: BuildCategoryView
  filled: boolean
  quantity: number
  selected: boolean
  onSelect: (slug: string) => void
  tooltipSide: 'top' | 'right' | 'bottom' | 'left'
}) {
  const Icon = category.Icon
  const tooltipLabel = `${category.name}${
    filled ? (quantity > 1 ? ` · selezionato ×${quantity}` : ' · selezionato') : ''
  }`

  return (
    <NavRailTooltip label={tooltipLabel} side={tooltipSide}>
      <button
        type="button"
        aria-label={category.name}
        aria-pressed={selected}
        onClick={() => onSelect(category.slug)}
        className={cn(
          'relative',
          shellNavIconClass(
            selected,
            selected
              ? cn('border-black/15 text-white shadow-brick-sm', category.colorClass)
              : undefined,
          ),
          !selected && filled && 'ring-2 ring-inset ring-black/10',
        )}
      >
        <Icon className="block size-[1.125rem] shrink-0 md:size-5" strokeWidth={selected ? 2.25 : 2} />
        {filled && !selected ? (
          <span
            className={cn(
              'absolute right-1 top-1 size-1.5 rounded-full border border-white/80 md:right-1.5 md:top-1.5 md:size-2',
              category.studClass,
            )}
            aria-hidden
          />
        ) : null}
      </button>
    </NavRailTooltip>
  )
}

function EditorRailNav({
  categories,
  filledBySlug,
  quantitiesBySlug,
  selectedSlug,
  onSelect,
  orientation,
}: {
  categories?: BuildCategoryView[]
  filledBySlug: Map<string, Component>
  quantitiesBySlug: Map<string, number>
  selectedSlug: string | null
  onSelect: (slug: string) => void
  orientation: 'vertical' | 'horizontal'
}) {
  const isVertical = orientation === 'vertical'
  const tooltipSide = isVertical ? 'right' : 'top'

  return (
    <nav
      aria-label="Categorie componenti"
      className={cn(
        shellPillClass,
        shellPillPaddingClass,
        'flex',
        isVertical ? 'flex-col items-center' : 'flex-row items-center',
      )}
    >
      <RailIconLink item={backToBuildsNavItem} tooltipSide={tooltipSide} />
      {categories?.map((category) => (
        <CategoryRailButton
          key={category.slug}
          category={category}
          filled={filledBySlug.has(category.slug)}
          quantity={quantitiesBySlug.get(category.slug) ?? 1}
          selected={selectedSlug === category.slug}
          onSelect={onSelect}
          tooltipSide={tooltipSide}
        />
      ))}
    </nav>
  )
}

function EditorRailAsides({
  children,
}: {
  children: (orientation: 'vertical' | 'horizontal') => ReactNode
}) {
  return (
    <>
      <aside className={sideNavRailFixedClass}>{children('vertical')}</aside>
      <aside className={sideNavRailMobileClass}>{children('horizontal')}</aside>
    </>
  )
}

export function EditorCategoryRail({
  categories,
  filledBySlug,
  quantitiesBySlug = new Map(),
  selectedSlug,
  onSelect,
  isLoading,
  isError,
}: EditorCategoryRailProps) {
  const railProps = {
    filledBySlug,
    quantitiesBySlug,
    selectedSlug,
    onSelect,
  }

  if (isLoading) {
    return (
      <EditorRailAsides>
        {(orientation) => <EditorRailNav {...railProps} orientation={orientation} />}
      </EditorRailAsides>
    )
  }

  if (isError || !categories?.length) {
    return (
      <EditorRailAsides>
        {(orientation) => <EditorRailNav {...railProps} orientation={orientation} />}
      </EditorRailAsides>
    )
  }

  return (
    <EditorRailAsides>
      {(orientation) => (
        <EditorRailNav {...railProps} categories={categories} orientation={orientation} />
      )}
    </EditorRailAsides>
  )
}

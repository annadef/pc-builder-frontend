/**
 * Rail di navigazione laterale con icone e link alle sezioni principali di StackPC.
 * Supporta orientamento verticale (desktop) e orizzontale (mobile).
 */
import { Link, useLocation } from 'react-router'

import { NavRailTooltip } from '@/components/layout/nav-rail-tooltip'
import { shellNavIconClass, shellPillClass, shellPillPaddingClass } from '@/components/layout/shell-styles'
import type { AppNavItem } from '@/lib/app-navigation'
import { cn } from '@/lib/utils'

type SideNavRailProps = {
  items: AppNavItem[]
  orientation?: 'vertical' | 'horizontal'
  className?: string
}

export function RailIconLink({
  item,
  tooltipSide = 'right',
}: {
  item: AppNavItem
  tooltipSide?: 'top' | 'right' | 'bottom' | 'left'
}) {
  const { pathname } = useLocation()
  const active = item.match(pathname)
  const Icon = item.icon

  return (
    <NavRailTooltip label={item.label} side={tooltipSide}>
      <Link
        to={item.to}
        aria-label={item.label}
        aria-current={active ? 'page' : undefined}
        className={cn(shellNavIconClass(active, item.activeClass))}
      >
        <Icon className="block size-[1.125rem] shrink-0 md:size-5" strokeWidth={active ? 2.25 : 2} />
      </Link>
    </NavRailTooltip>
  )
}

export function SideNavRail({
  items,
  orientation = 'vertical',
  className,
}: SideNavRailProps) {
  if (items.length === 0) return null

  const isVertical = orientation === 'vertical'
  const tooltipSide = isVertical ? 'right' : 'top'

  return (
    <nav
      aria-label="Navigazione principale"
      className={cn(
        shellPillClass,
        shellPillPaddingClass,
        'flex',
        isVertical ? 'flex-col items-center' : 'flex-row items-center',
        className,
      )}
    >
      {items.map((item) => (
        <RailIconLink
          key={`${item.to}-${item.label}`}
          item={item}
          tooltipSide={tooltipSide}
        />
      ))}
    </nav>
  )
}

export const sideNavRailFixedClass =
  'fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 md:block'

export const sideNavRailMobileClass =
  'fixed bottom-4 left-1/2 z-40 max-w-[calc(100vw-2rem)] -translate-x-1/2 md:hidden'

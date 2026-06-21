/**
 * Guscio layout principale di StackPC con rail laterale, top bar e area contenuto.
 * Adatta la navigazione al contesto (editor build, auth, route standard).
 */
import { useLocation } from 'react-router'

import { FloatingTopBar } from '@/components/layout/floating-top-bar'
import {
  SideNavRail,
  sideNavRailFixedClass,
  sideNavRailMobileClass,
} from '@/components/layout/side-nav-rail'
import { shellContentPlateClass, shellLayoutColumnClass } from '@/components/layout/shell-styles'
import { SectionBadge } from '@/components/layout/section-badge'
import { useAuthState } from '@/features/auth/use-auth-session'
import { getAppRailItems, isBuildEditorPath } from '@/lib/app-navigation'
import { cn } from '@/lib/utils'

type AppShellProps = {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'auth'
}

export function AppShell({ children, className, variant = 'default' }: AppShellProps) {
  const { user, isAuthenticated } = useAuthState()
  const { pathname } = useLocation()
  const isBuildEditor = isBuildEditorPath(pathname)
  const isAuthPage = variant === 'auth'
  const isGuestHome = pathname === '/' && !isAuthenticated
  const isAuthenticatedHome = pathname === '/' && isAuthenticated
  const showSectionBadge = !isGuestHome && !isAuthenticatedHome
  const railItems = getAppRailItems(pathname, isAuthenticated, Boolean(user?.is_admin))
  const showGlobalRail = !isBuildEditor && railItems.length > 0
  const sectionLabel = railItems.find((item) => item.match(pathname))?.label ?? 'App'
  const sectionBadge = <SectionBadge>StackPC · {sectionLabel}</SectionBadge>

  return (
    <div className={cn('min-h-screen', className)}>
      {showGlobalRail ? (
        <aside className={sideNavRailFixedClass}>
          <SideNavRail items={railItems} />
        </aside>
      ) : null}

      <div className={cn(shellLayoutColumnClass, 'flex flex-col gap-4 md:gap-6')}>
        <FloatingTopBar
          isAuthenticated={isAuthenticated}
          userName={user?.name}
          userEmail={user?.email}
          isAdmin={Boolean(user?.is_admin)}
        />
        {isAuthPage ? (
          <main className="flex min-h-[min(32rem,calc(100vh-12rem))] min-w-0 flex-1 items-center justify-center">
            {children}
          </main>
        ) : isBuildEditor ? (
          <main className="min-w-0">{children}</main>
        ) : isGuestHome ? (
          <main className="min-w-0">{children}</main>
        ) : (
          <div className={cn(shellContentPlateClass, 'min-w-0', showSectionBadge && 'space-y-4')}>
            {showSectionBadge ? sectionBadge : null}
            <main className="min-w-0">{children}</main>
          </div>
        )}
      </div>

      {showGlobalRail ? (
        <aside className={sideNavRailMobileClass}>
          <SideNavRail items={railItems} orientation="horizontal" />
        </aside>
      ) : null}
    </div>
  )
}

/**
 * Hub dashboard per utenti autenticati con statistiche, configurazioni recenti e accessi rapidi.
 * Punto centrale post-login per riprendere build e aprire il configuratore StackPC.
 */
import { Link } from 'react-router'
import { Grid3x3Icon, LayersIcon, MonitorIcon, PlusIcon, WrenchIcon } from 'lucide-react'

import { BuildCard } from '@/components/builds/build-card'
import { BuildListSkeleton } from '@/components/builds/build-list-skeleton'
import { CompatibilityTeaser } from '@/components/compatibility/compatibility-teaser'
import { DashboardStatCard } from '@/components/dashboard/dashboard-stat-card'
import { WorkbenchPanel } from '@/components/dashboard/workbench-panel'
import { PanelCallout } from '@/components/layout/panel-callout'
import { UserAvatar } from '@/components/user/user-avatar'
import { Button } from '@/components/ui/button'
import { useBuilds } from '@/features/builds/builds.queries'
import type { Build } from '@/features/builds/builds.type'
import { useBuildCategories } from '@/features/categories/categories.queries'
import type { BuildCategoryView } from '@/features/categories/categories.view'
import { useAuthState } from '@/features/auth/use-auth-session'
import { buildEditorPath } from '@/lib/build-editor-routes'

type RecentBuildsProps = {
  builds?: Build[]
  isLoading: boolean
  categories?: BuildCategoryView[]
}

function RecentBuilds({ builds, isLoading, categories }: RecentBuildsProps) {
  if (isLoading) {
    return <BuildListSkeleton count={2} columns="three" />
  }

  if (!builds?.length) {
    return (
      <PanelCallout
        icon={MonitorIcon}
        title="Nessuna configurazione salvata"
        description="Seleziona un componente dalla panoramica oppure crea una nuova configurazione."
      >
        <Button
          render={<Link to={buildEditorPath()} />}
          nativeButton={false}
          variant="brick"
        >
          <PlusIcon />
          Nuova configurazione
        </Button>
      </PanelCallout>
    )
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {builds.slice(0, 3).map((build) => (
        <li key={build.id}>
          <BuildCard build={build} categories={categories} />
        </li>
      ))}
    </ul>
  )
}

export function DashboardUserHub() {
  const { user } = useAuthState()
  const { data: builds, isPending, isFetching } = useBuilds()
  const isLoadingBuilds = isPending || isFetching
  const {
    data: categories,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
  } = useBuildCategories()

  const buildCount = builds?.length ?? 0
  const categoryCount = categories?.length ?? 0
  const firstName = user?.name?.split(' ')[0] ?? 'utente'

  return (
    <div className="space-y-12 pb-10">
      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <UserAvatar name={user?.name} email={user?.email} isAdmin={user?.is_admin} size="lg" />
            <div className="min-w-0 space-y-1">
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                Bentornato, {firstName}
              </h1>
              <p className="text-sm text-muted-foreground">
                Riprendi una configurazione salvata o seleziona una categoria per iniziare.
              </p>
            </div>
          </div>
          <Button
            render={<Link to={buildEditorPath()} />}
            nativeButton={false}
            variant="brick"
            className="w-full sm:w-auto sm:shrink-0"
          >
            <WrenchIcon />
            Nuova configurazione
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <DashboardStatCard
            label="Configurazioni salvate"
            value={buildCount}
            icon={LayersIcon}
          />
          <DashboardStatCard
            label="Categorie disponibili"
            value={categoryCount}
            icon={Grid3x3Icon}
          />
        </div>

        <WorkbenchPanel
          isAuthenticated
          categories={categories}
          isLoading={isCategoriesLoading}
          isError={isCategoriesError}
        />
        <CompatibilityTeaser isAuthenticated />
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <h2 className="text-xl font-bold tracking-tight md:text-2xl">Configurazioni recenti</h2>
            <p className="text-sm text-muted-foreground">Continua da dove avevi interrotto.</p>
          </div>
          <Button
            render={<Link to="/builds" />}
            nativeButton={false}
            variant="brick-outline"
            className="w-full sm:w-auto sm:shrink-0"
          >
            <LayersIcon />
            Vedi tutte
          </Button>
        </div>
        <RecentBuilds builds={builds} isLoading={isLoadingBuilds} categories={categories} />
      </section>
    </div>
  )
}

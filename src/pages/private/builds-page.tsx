/**
 * Pagina privata con l'elenco delle configurazioni PC salvate dall'utente.
 * Permette di aprire, confrontare o creare nuove build in StackPC.
 */
import { Link } from 'react-router'
import { GitCompareArrowsIcon, MonitorIcon, PlusIcon, WrenchIcon } from 'lucide-react'

import { BuildCard } from '@/components/builds/build-card'
import { BuildListSkeleton } from '@/components/builds/build-list-skeleton'
import { PanelCallout } from '@/components/layout/panel-callout'
import { useBuilds } from '@/features/builds/builds.queries'
import { useBuildCategories } from '@/features/categories/categories.queries'
import { InlineAlert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { getApiErrorMessage } from '@/lib/api-error'

const BuildsPage = () => {
  const { data: builds, isPending, isFetching, isError, error } = useBuilds()
  const { data: categories } = useBuildCategories()
  const isLoadingBuilds = isPending || isFetching

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold">Le mie configurazioni</h1>
          <p className="text-sm text-muted-foreground">
            Configurazioni PC salvate con prezzo totale e consumo stimato.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:shrink-0">
          {builds && builds.length >= 2 ? (
            <Button
              render={<Link to="/builds/compare" />}
              nativeButton={false}
              variant="brick-outline"
              className="w-full sm:w-auto"
            >
              <GitCompareArrowsIcon />
              Confronta
            </Button>
          ) : null}
          <Button
            render={<Link to="/builds/new" />}
            nativeButton={false}
            variant="brick"
            className="w-full sm:w-auto"
          >
            <WrenchIcon />
            Nuova configurazione
          </Button>
        </div>
      </div>

      {isLoadingBuilds ? <BuildListSkeleton /> : null}

      <InlineAlert
        message={isError ? getApiErrorMessage(error, 'Errore nel caricamento.') : null}
      />

      {!isLoadingBuilds && !isError && builds?.length === 0 ? (
        <PanelCallout
          icon={MonitorIcon}
          title="Nessuna configurazione"
          description="Non hai ancora salvato alcuna configurazione PC."
        >
          <Button render={<Link to="/builds/new" />} nativeButton={false} variant="brick">
            <PlusIcon />
            Crea la prima configurazione
          </Button>
        </PanelCallout>
      ) : null}

      {builds && builds.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2">
          {builds.map((build) => (
            <li key={build.id}>
              <BuildCard build={build} variant="plain" categories={categories} />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export default BuildsPage

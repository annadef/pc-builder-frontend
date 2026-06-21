/**
 * Pagina pubblica del catalogo categorie hardware con accesso al configuratore.
 * Elenca le categorie disponibili e invita ospiti o utenti ad aprire l'editor StackPC.
 */
import { AuthCallout } from '@/components/auth/auth-callout'
import { CategorySetCard } from '@/components/catalog/category-set-card'
import { Skeleton } from '@/components/ui/skeleton'
import { useBuildCategories } from '@/features/categories/categories.queries'
import { useAuthState } from '@/features/auth/use-auth-session'

const CatalogPage = () => {
  const { isAuthenticated } = useAuthState()
  const { data: categories, isLoading, isError } = useBuildCategories()

  return (
    <div className="space-y-10 pb-10">
      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Componenti hardware</h1>
            <p className="text-muted-foreground">
              Scegli una categoria e apri il configuratore con compatibilità e prezzi aggiornati.
            </p>
          </div>
          {!isLoading && categories?.length ? (
            <p className="text-xs font-medium text-muted-foreground sm:shrink-0">
              {categories.length} categorie
            </p>
          ) : null}
        </div>

        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => (
              <Skeleton key={index} className="h-52 rounded-xl" />
            ))}
          </div>
        ) : isError || !categories?.length ? (
          <p className="text-sm text-muted-foreground">
            Impossibile caricare le categorie dal server.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <CategorySetCard
                key={category.slug}
                category={category}
                isAuthenticated={isAuthenticated}
              />
            ))}
          </div>
        )}
      </section>

      {!isAuthenticated ? (
        <AuthCallout
          title="Inizia a configurare"
          description="Accedi per salvare le configurazioni e usare il configuratore con compatibilità e prezzi aggiornati."
        />
      ) : null}
    </div>
  )
}

export default CatalogPage

/**
 * Home completa per visitatori: hero, workbench categorie, passaggi e teaser compatibilità.
 * Composizione delle sezioni pubbliche mostrate quando l'utente non è autenticato.
 */
import { AuthCallout } from '@/components/auth/auth-callout'
import { CompatibilityTeaser } from '@/components/compatibility/compatibility-teaser'
import { GuestHero } from '@/components/dashboard/guest-hero'
import { HowItWorksSteps } from '@/components/dashboard/how-it-works-steps'
import { WorkbenchPanel } from '@/components/dashboard/workbench-panel'
import { shellContentPlateClass } from '@/components/layout/shell-styles'
import { useBuildCategories } from '@/features/categories/categories.queries'
import { buildEditorLoginState } from '@/lib/build-editor-routes'
import { cn } from '@/lib/utils'

export function DashboardGuestHome() {
  const {
    data: categories,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
  } = useBuildCategories()

  return (
    <div className={cn(shellContentPlateClass, 'min-w-0 pb-10 md:pb-6')}>
      <div className="space-y-10">
        <GuestHero />

        <section className="space-y-6">
          <WorkbenchPanel
            isAuthenticated={false}
            categories={categories}
            isLoading={isCategoriesLoading}
            isError={isCategoriesError}
          />
          <CompatibilityTeaser />
        </section>

        <HowItWorksSteps />

        <AuthCallout
          title="Salva le tue configurazioni"
          description="Accedi per salvare configurazioni, generare preventivi e riprendere il lavoro in qualsiasi momento."
          loginState={buildEditorLoginState()}
        />
      </div>
    </div>
  )
}

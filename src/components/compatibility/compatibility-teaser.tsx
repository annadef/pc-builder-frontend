/**
 * Link testuale che invita ad aprire il configuratore per verificare compatibilità.
 * Adatta il target (login o editor) in base allo stato di autenticazione dell'utente.
 */
import { Link } from 'react-router'
import { Link2Icon } from 'lucide-react'

import { buildEditorLoginState, buildEditorPath } from '@/lib/build-editor-routes'

type CompatibilityTeaserProps = {
  isAuthenticated?: boolean
}

export function CompatibilityTeaser({ isAuthenticated = false }: CompatibilityTeaserProps) {
  return (
    <p className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-muted-foreground">
      <Link2Icon className="size-4 shrink-0 text-brick-brand" aria-hidden />
      <span>
        Compatibilità e consumo energetico si verificano nel configuratore —{' '}
        {isAuthenticated ? (
          <Link to={buildEditorPath()} className="font-semibold text-foreground hover:underline">
            crea una configurazione
          </Link>
        ) : (
          <Link
            to="/login"
            state={buildEditorLoginState()}
            className="font-semibold text-foreground hover:underline"
          >
            accedi per iniziare
          </Link>
        )}
        .
      </span>
    </p>
  )
}

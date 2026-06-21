/**
 * Pannello che mostra la completezza della configurazione per ogni categoria.
 * Evidenzia slot mancanti e consente di saltare direttamente alla categoria da compilare.
 */
import { CheckCircle2Icon, CircleDashedIcon, CircleIcon, Loader2Icon } from 'lucide-react'

import {
  EditorPanelLoading,
  EditorPanelShell,
} from '@/components/builds/build-editor/editor-panel-shell'
import { Alert, AlertDescription } from '@/components/ui/alert'
import type { BuildCompleteness } from '@/features/builds/builds.type'
import { getCategoryTheme } from '@/features/categories/categories.view'
import { cn } from '@/lib/utils'

type BuildCompletenessPanelProps = {
  completeness?: BuildCompleteness | null
  isLoading?: boolean
  onSelectCategory?: (slug: string) => void
  className?: string
}

export function BuildCompletenessPanel({
  completeness,
  isLoading = false,
  onSelectCategory,
  className,
}: BuildCompletenessPanelProps) {
  if (isLoading && !completeness) {
    return (
      <EditorPanelLoading message="Verifica completezza…" className={className} />
    )
  }

  if (!completeness) {
    return null
  }

  const { missing_required, missing_optional, mounted_count, is_partial, is_complete } = completeness

  return (
    <EditorPanelShell className={className}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-bold uppercase tracking-wide">
          {is_partial ? 'Configurazione parziale' : 'Completezza configurazione'}
        </h3>
        {isLoading ? <Loader2Icon className="size-3.5 animate-spin text-muted-foreground" /> : null}
      </div>

      {is_partial ? (
        <p className="text-sm text-muted-foreground">
          {mounted_count === 1
            ? 'Hai selezionato un solo componente — ad esempio per un upgrade mirato. Puoi salvare e richiedere un preventivo anche così.'
            : 'Non serve includere tutte le categorie per salvare. Aggiungi solo i componenti che vuoi confrontare o acquistare.'}
        </p>
      ) : null}

      {is_complete ? (
        <Alert variant="success">
          <CheckCircle2Icon />
          <AlertDescription>
            Tutte le categorie obbligatorie sono state selezionate.
          </AlertDescription>
        </Alert>
      ) : null}

      {missing_required.length > 0 ? (
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {is_partial ? 'Checklist PC completo' : 'Categorie mancanti'}
          </p>
          {!is_partial ? (
            <p className="text-xs text-muted-foreground">
              Riferimento per un assemblaggio completo, non un requisito per salvare.
            </p>
          ) : null}
          <ul className="space-y-1">
            {missing_required.map(({ slug, label }) => (
              <MissingCategoryItem
                key={slug}
                slug={slug}
                label={label}
                onSelect={onSelectCategory}
              />
            ))}
          </ul>
        </div>
      ) : null}

      {missing_optional.length > 0 ? (
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Opzionali
          </p>
          <ul className="space-y-1">
            {missing_optional.map(({ slug, label }) => (
              <MissingCategoryItem
                key={slug}
                slug={slug}
                label={label}
                optional
                onSelect={onSelectCategory}
              />
            ))}
          </ul>
        </div>
      ) : null}
    </EditorPanelShell>
  )
}

type MissingCategoryItemProps = {
  slug: string
  label: string
  optional?: boolean
  onSelect?: (slug: string) => void
}

function MissingCategoryItem({ slug, label, optional = false, onSelect }: MissingCategoryItemProps) {
  const { Icon, colorClass } = getCategoryTheme(slug)
  const content = (
    <>
      {optional ? (
        <CircleDashedIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
      ) : (
        <CircleIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
      )}
      <span
        className={cn(
          'flex size-6 shrink-0 items-center justify-center rounded-md border border-black/10 dark:border-white/10',
          colorClass,
        )}
      >
        <Icon className="size-3.5 text-white" />
      </span>
      <span>{label}</span>
    </>
  )

  if (onSelect) {
    return (
      <li>
        <button
          type="button"
          onClick={() => onSelect(slug)}
          className="flex w-full items-start gap-2 rounded-lg px-1 py-1 text-left text-sm text-foreground transition-colors hover:bg-muted/60"
        >
          {content}
        </button>
      </li>
    )
  }

  return (
    <li className="flex items-start gap-2 py-1 text-sm text-foreground">
      {content}
    </li>
  )
}

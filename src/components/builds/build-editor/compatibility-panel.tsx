/**
 * Mostra l'esito della verifica di compatibilità hardware nella configurazione corrente.
 * Elenca problemi, avvisi e conferme con icone e messaggi descrittivi.
 */
import { AlertTriangleIcon, CheckCircle2Icon, Loader2Icon, PlugIcon, XCircleIcon } from 'lucide-react'

import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  EditorEmptyState,
  EditorPanelLoading,
  EditorPanelShell,
} from '@/components/builds/build-editor/editor-panel-shell'
import type { CompatibilityResult } from '@/features/builds/builds.type'
import { cn } from '@/lib/utils'

type CompatibilityPanelProps = {
  compatibility?: CompatibilityResult | null
  isLoading?: boolean
  className?: string
}

export function CompatibilityPanel({
  compatibility,
  isLoading = false,
  className,
}: CompatibilityPanelProps) {
  if (isLoading && !compatibility) {
    return (
      <EditorPanelLoading message="Verifica compatibilità in corso…" className={className} />
    )
  }

  if (!compatibility) {
    return (
      <EditorEmptyState
        icon={PlugIcon}
        title="Compatibilità in attesa"
        description="Aggiungi almeno un componente per visualizzare compatibilità e consumo in tempo reale."
        className={cn('min-h-0', className)}
      />
    )
  }

  const { errors, warnings, total_watt, psu_capacity } = compatibility
  const hasIssues = errors.length > 0 || warnings.length > 0

  return (
    <EditorPanelShell className={className}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
          Compatibilità
          {isLoading ? <Loader2Icon className="size-3.5 animate-spin text-muted-foreground" /> : null}
        </h3>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>{total_watt ?? 0} W totali</span>
          {psu_capacity != null ? <span>PSU {psu_capacity} W</span> : null}
        </div>
      </div>

      {!hasIssues ? (
        <Alert variant="success">
          <CheckCircle2Icon />
          <AlertDescription>
            I componenti selezionati sono compatibili tra loro.
          </AlertDescription>
        </Alert>
      ) : null}

      {errors.length > 0 ? (
        <ul className="space-y-2">
          {errors.map((message) => (
            <li key={message}>
              <Alert variant="destructive">
                <XCircleIcon />
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            </li>
          ))}
        </ul>
      ) : null}

      {warnings.length > 0 ? (
        <ul className="space-y-2">
          {warnings.map((message) => (
            <li key={message}>
              <Alert variant="warning">
                <AlertTriangleIcon />
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            </li>
          ))}
        </ul>
      ) : null}
    </EditorPanelShell>
  )
}

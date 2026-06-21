/**
 * Gestisce creazione, aggiornamento ed esportazione dei preventivi della configurazione.
 * Sincronizza il preventivo con lo stato della build e avvisa se ci sono modifiche non salvate.
 */
import { AlertTriangleIcon, CheckCircle2Icon, FileDownIcon, ReceiptIcon } from 'lucide-react'

import { EditorPanelShell } from '@/components/builds/build-editor/editor-panel-shell'
import { InlineAlert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useQuoteActions } from '@/features/quotes/quotes.mutations'
import {
  isQuoteCurrentWithBuild,
  type QuoteBuildState,
} from '@/features/quotes/quote-build-sync'
import { useBuildQuotes } from '@/features/quotes/quotes.queries'
import { getApiErrorMessage } from '@/lib/api-error'

type QuotesPanelProps = {
  buildId: number
  config: QuoteBuildState
  hasUnsavedChanges: boolean
  onEnsureSaved: () => Promise<boolean>
}

export function QuotesPanel({
  buildId,
  config,
  hasUnsavedChanges,
  onEnsureSaved,
}: QuotesPanelProps) {
  const { data: quotes, isLoading: isQuotesLoading } = useBuildQuotes(buildId)
  const { createQuote, downloadHtml, downloadCsv, isPending, error } = useQuoteActions()

  const latestQuote = quotes?.[0]
  const quoteMatchesConfig =
    Boolean(latestQuote) && isQuoteCurrentWithBuild(config, latestQuote)
  const canDownload = Boolean(quotes?.length)

  const handleGenerate = async () => {
    if (quoteMatchesConfig) return

    if (hasUnsavedChanges) {
      const saved = await onEnsureSaved()
      if (!saved) return
    }

    createQuote.mutate(buildId)
  }

  const actions = [
    {
      label: 'Genera preventivo',
      icon: ReceiptIcon,
      variant: 'brick' as const,
      disabled: isPending || isQuotesLoading || quoteMatchesConfig,
      onClick: handleGenerate,
    },
    {
      label: 'HTML',
      icon: FileDownIcon,
      variant: 'brick-outline' as const,
      disabled: isPending || !canDownload,
      onClick: () => downloadHtml.mutate(buildId),
    },
    {
      label: 'CSV',
      icon: FileDownIcon,
      variant: 'brick-outline' as const,
      disabled: isPending || !canDownload,
      onClick: () => downloadCsv.mutate(buildId),
    },
  ]

  const errorMessage = error
    ? getApiErrorMessage(error, 'Impossibile gestire il preventivo.')
    : null

  return (
    <EditorPanelShell className="space-y-4">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wide">Preventivi</h3>
        <p className="text-sm text-muted-foreground">
          Congela prezzo e componenti attuali. Poi scarica il preventivo in HTML o CSV.
        </p>
      </div>

      {quoteMatchesConfig ? (
        <InlineAlert
          variant="success"
          icon={<CheckCircle2Icon />}
          message="L'ultimo preventivo riflette già questa configurazione. Scarica HTML o CSV."
        />
      ) : hasUnsavedChanges ? (
        <InlineAlert
          variant="warning"
          icon={<AlertTriangleIcon />}
          message="Hai modifiche non salvate: generando, la configurazione verrà salvata automaticamente."
        />
      ) : null}

      <div className="flex flex-wrap gap-2">
        {actions.map(({ label, icon: Icon, variant, disabled, onClick }) => (
          <Button
            key={label}
            type="button"
            variant={variant}
            disabled={disabled}
            onClick={onClick}
          >
            <Icon />
            {label}
          </Button>
        ))}
      </div>

      <InlineAlert message={errorMessage} />

      {isQuotesLoading ? (
        <Skeleton className="h-20 rounded-lg" />
      ) : quotes?.length ? (
        <ul className="space-y-2">
          {quotes.slice(0, 5).map((quote) => (
            <li
              key={quote.id}
              className="flex items-center justify-between rounded-lg border border-black/10 px-3 py-2 text-sm"
            >
              <span>€ {quote.price}</span>
              <span className="text-muted-foreground">
                {new Date(quote.created_at).toLocaleString('it-IT')}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">Nessun preventivo generato.</p>
      )}
    </EditorPanelShell>
  )
}

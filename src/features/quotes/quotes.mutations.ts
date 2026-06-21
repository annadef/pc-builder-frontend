/**
 * Hook React Query per creare preventivi e scaricarli in HTML/CSV da una build StackPC.
 * Gestisce il download lato client e invalida la cache quotes della build.
 */
import { useMutation, useQueryClient } from '@tanstack/react-query'

import {
  QuotesService,
  type QuoteDownloadFormat,
} from '@/features/quotes/quotes.service'
import { queryKeys } from '@/lib/query-keys'

const DOWNLOAD_CONFIG: Record<
  QuoteDownloadFormat,
  { extension: string; mime: string }
> = {
  html: { extension: 'html', mime: 'text/html' },
  csv: { extension: 'csv', mime: 'text/csv' },
}

function downloadBlob(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

function useCreateQuote() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (buildId: number) => {
      const { data } = await QuotesService.create(buildId)
      return data
    },
    onSuccess: (_, buildId) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.quotes.list(buildId) })
    },
  })
}

function useDownloadQuote(format: QuoteDownloadFormat) {
  const { extension, mime } = DOWNLOAD_CONFIG[format]

  return useMutation({
    mutationFn: async (buildId: number) => {
      const { data } = await QuotesService.download(buildId, format)
      return { buildId, content: data }
    },
    onSuccess: ({ buildId, content }) => {
      downloadBlob(content, `preventivo-build-${buildId}.${extension}`, mime)
    },
  })
}

export function useQuoteActions() {
  const createQuote = useCreateQuote()
  const downloadHtml = useDownloadQuote('html')
  const downloadCsv = useDownloadQuote('csv')

  return {
    createQuote,
    downloadHtml,
    downloadCsv,
    isPending: createQuote.isPending || downloadHtml.isPending || downloadCsv.isPending,
    error: createQuote.error ?? downloadHtml.error ?? downloadCsv.error,
  }
}

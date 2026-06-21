/**
 * Client HTTP per i preventivi StackPC associati a una configurazione (lista, creazione, export).
 * Espone formati di download HTML e CSV per condivisione o stampa del preventivo.
 */
import type { QuoteListItem } from '@/features/quotes/quotes.type'
import { http } from '@/lib/http'

export type QuoteDownloadFormat = 'html' | 'csv'

const DOWNLOAD_HEADERS: Record<QuoteDownloadFormat, string> = {
  html: 'text/html',
  csv: 'text/csv',
}

export class QuotesService {
  static async list(buildId: number) {
    return http.get<QuoteListItem[]>(`/builds/${buildId}/quotes`)
  }

  static async create(buildId: number) {
    return http.post<QuoteListItem>(`/builds/${buildId}/quote`)
  }

  static async download(buildId: number, format: QuoteDownloadFormat) {
    return http.get<string>(`/builds/${buildId}/quote/export`, {
      params: format === 'csv' ? { format: 'csv' } : undefined,
      headers: { Accept: DOWNLOAD_HEADERS[format] },
      responseType: 'text',
    })
  }
}

/**
 * Logica di sincronizzazione tra build corrente e ultimo preventivo StackPC.
 * Rileva divergenze su nome, prezzo, watt e componenti rispetto allo snapshot del quote.
 */
import type { Build, BuildItemInput } from '@/features/builds/builds.type'
import { itemsToInputs } from '@/lib/build-items'
import type { QuoteListItem } from '@/features/quotes/quotes.type'

export type QuoteBuildState = Pick<Build, 'name' | 'total_price' | 'total_watt'> & {
  items?: BuildItemInput[]
}

type BuildItemLike = Pick<BuildItemInput, 'component_id' | 'quantity'>

function normalizeItems(items: BuildItemLike[]): string {
  return JSON.stringify(
    [...items]
      .map((item) => ({
        component_id: item.component_id,
        quantity: item.quantity,
      }))
      .sort((a, b) => a.component_id - b.component_id),
  )
}

export function isQuoteCurrentWithBuild(
  build: QuoteBuildState,
  quote: QuoteListItem,
): boolean {
  const snapshot = quote.snapshot

  if (!snapshot?.build || !snapshot.items) {
    return false
  }

  const buildItems = build.items ?? []
  const snapshotItems = snapshot.items.map((item) => ({
    component_id: item.component_id,
    quantity: item.quantity,
  }))

  return (
    build.name === snapshot.build.name &&
    build.total_price === snapshot.build.total_price &&
    build.total_watt === snapshot.build.total_watt &&
    normalizeItems(buildItems) === normalizeItems(snapshotItems)
  )
}

export function hasDraftChanges(
  saved: Pick<Build, 'name' | 'items'>,
  draftName: string,
  draftItems: BuildItemInput[],
): boolean {
  const normalizedDraftName = draftName.trim() || 'Nuova configurazione'

  if (saved.name !== normalizedDraftName) {
    return true
  }

  return normalizeItems(itemsToInputs(saved.items ?? [])) !== normalizeItems(draftItems)
}

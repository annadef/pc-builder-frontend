/**
 * Tipi dei preventivi StackPC generati da una build, incluso lo snapshot immutabile.
 * Usati nella lista preventivi e nel confronto tra stato build corrente e ultimo quote.
 */
type QuoteSnapshot = {
  build: {
    name: string
    total_price: string
    total_watt: number
  }
  items: Array<{
    component_id: number
    quantity: number
  }>
}

export type QuoteListItem = {
  id: number
  price: string
  created_at: string
  snapshot?: QuoteSnapshot | null
}

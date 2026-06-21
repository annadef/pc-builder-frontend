/**
 * Tipi TypeScript dell'utente autenticato StackPC (id, email, flag admin, date).
 * Usati dallo store Zustand e dalle chiamate API di autenticazione.
 */
export type User = {
  id: number
  name: string
  email: string
  is_admin: boolean
  email_verified_at: string | null
  created_at: string
  updated_at: string
}

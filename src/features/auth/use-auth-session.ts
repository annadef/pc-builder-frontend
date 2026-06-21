/**
 * Hook React per lo stato di autenticazione e il ripristino sessione StackPC al mount.
 * Verifica il token con /me e fa logout automatico se la sessione non è più valida.
 */
import { useEffect } from 'react'

import { AuthService } from '@/features/auth/auth.service'
import { useAuthStore } from '@/features/auth/auth.store'
import { resetPrivateQueries } from '@/lib/query-client'

export function useAuthState() {
  const token = useAuthStore((s) => s.token)
  const user = useAuthStore((s) => s.user)

  return {
    token,
    user,
    isAuthenticated: Boolean(token && user),
  }
}

export function useAuthSession() {
  const state = useAuthState()

  useEffect(() => {
    if (!state.token) {
      return
    }

    AuthService.me()
      .then((res) => {
        useAuthStore.getState().login(res.data, state.token!)
      })
      .catch(() => {
        resetPrivateQueries()
        useAuthStore.getState().logout()
      })
  }, [state.token])

  return state
}

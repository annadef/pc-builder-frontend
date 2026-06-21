/**
 * Store Zustand persistente per la sessione StackPC: utente, token JWT e azioni login/logout.
 * Sincronizza lo stato di autenticazione con localStorage per mantenere l'accesso tra ricariche.
 */
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import type { User } from '@/features/auth/auth.type'

type AuthStore = {
  user: User | undefined
  token: string
  login: (user: User, token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: undefined,
      token: '',
      login(user, token) {
        set({ user, token })
      },
      logout() {
        set({ user: undefined, token: '' })
      },
    }),
    {
      name: 'authStore',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)

/**
 * Servizio HTTP per login, registrazione, logout e profilo utente in StackPC.
 * Al successo aggiorna lo store Zustand e invalida le query private (build e preventivi).
 */
import type { LoginInput, RegisterInput } from '@/features/auth/auth.schema'
import { useAuthStore } from '@/features/auth/auth.store'
import type { User } from '@/features/auth/auth.type'
import { http } from '@/lib/http'
import { resetPrivateQueries } from '@/lib/query-client'

function completeAuthResponse(res: { data: { user: User; token: string } }) {
  const { token, user } = res.data

  if (!token) {
    throw new Error('Token non valido')
  }

  useAuthStore.getState().login(user, token)
  resetPrivateQueries()
  return res
}

export class AuthService {
  static async login(data: LoginInput) {
    const res = await http.post<{ user: User; token: string }>('/login', data)
    return completeAuthResponse(res)
  }

  static async register(data: RegisterInput) {
    const res = await http.post<{ user: User; token: string }>('/register', data)
    return completeAuthResponse(res)
  }

  static async me() {
    return http.get<User>('/user')
  }

  static async logout() {
    try {
      await http.post('/logout')
    } finally {
      resetPrivateQueries()
      useAuthStore.getState().logout()
    }
  }
}

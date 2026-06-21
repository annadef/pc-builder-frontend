/**
 * Client Axios condiviso StackPC verso l'API Laravel, con interceptor Bearer dal store Zustand.
 * Esporta anche il tipo LaravelPaginatedResponse per liste paginate del catalogo componenti.
 */
import axios from 'axios'

import { useAuthStore } from '@/features/auth/auth.store'
import { myEnv } from '@/lib/env'

export const http = axios.create({
  baseURL: myEnv.backendApiUrl,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

http.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export type LaravelPaginatedResponse<T> = {
  current_page: number
  data: T[]
  first_page_url: string
  from: number | null
  last_page: number
  last_page_url: string
  next_page_url: string | null
  path: string
  per_page: number
  prev_page_url: string | null
  to: number | null
  total: number
}

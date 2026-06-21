/**
 * Utility per estrarre messaggi di errore dalle risposte Axios/Laravel in StackPC.
 * Include parsing degli errori di compatibilità build (422 con errors/warnings).
 */
import { isAxiosError } from 'axios'

type ApiErrorBody = {
  message?: string
  errors?: string[] | Record<string, string[]>
  warnings?: string[]
}

export function getApiErrorMessage(error: unknown, fallback = 'Si è verificato un errore.'): string {
  if (isAxiosError<ApiErrorBody>(error)) {
    const data = error.response?.data

    if (data?.errors && typeof data.errors === 'object' && !Array.isArray(data.errors)) {
      const messages = Object.values(data.errors).flat()
      if (messages.length > 0) {
        return messages.join(' ')
      }
    }

    if (Array.isArray(data?.errors) && data.errors.length > 0) {
      return data.errors.join(' ')
    }

    if (data?.message) {
      return data.message
    }

    return error.message ?? fallback
  }

  if (error instanceof Error) {
    return error.message
  }

  return fallback
}

export function getCompatibilityFeedback(error: unknown) {
  if (!isAxiosError<ApiErrorBody>(error) || error.response?.status !== 422) {
    return null
  }

  const data = error.response.data
  const errors = Array.isArray(data.errors) ? data.errors : []
  const warnings = Array.isArray(data.warnings) ? data.warnings : []

  if (errors.length === 0 && warnings.length === 0) {
    return null
  }

  return { errors, warnings }
}

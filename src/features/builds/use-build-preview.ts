/**
 * Hook con preview debounced della configurazione StackPC via API /builds/preview.
 * Calcola compatibilità, watt e prezzo mentre l'utente modifica gli item nell'editor.
 */
import { useEffect, useMemo, useRef, useState } from 'react'

import { BuildsService } from '@/features/builds/builds.service'
import type { BuildItemInput, BuildPreviewResponse } from '@/features/builds/builds.type'
import { getApiErrorMessage } from '@/lib/api-error'

const PREVIEW_DEBOUNCE_MS = 400

export function useBuildPreview(items: BuildItemInput[]) {
  const [preview, setPreview] = useState<BuildPreviewResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const requestIdRef = useRef(0)

  const itemsKey = useMemo(() => JSON.stringify(items), [items])

  useEffect(() => {
    const requestId = ++requestIdRef.current
    setIsLoading(true)
    setError(null)

    const timer = window.setTimeout(async () => {
      try {
        const { data } = await BuildsService.preview({
          items: JSON.parse(itemsKey) as BuildItemInput[],
        })
        if (requestId === requestIdRef.current) {
          setPreview(data)
        }
      } catch (err) {
        if (requestId === requestIdRef.current) {
          setPreview(null)
          setError(getApiErrorMessage(err))
        }
      } finally {
        if (requestId === requestIdRef.current) {
          setIsLoading(false)
        }
      }
    }, PREVIEW_DEBOUNCE_MS)

    return () => {
      window.clearTimeout(timer)
    }
  }, [itemsKey])

  return { preview, isLoading, error }
}

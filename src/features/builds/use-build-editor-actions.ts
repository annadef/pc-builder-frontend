/**
 * Hook con le azioni dell'editor configurazioni StackPC: salva, elimina e naviga dopo submit.
 * Gestisce errori di compatibilità 422 e aggiorna insight e cache React Query della build.
 */
import { useNavigate } from 'react-router'
import { useCallback, useState } from 'react'

import { useCreateBuild, useDeleteBuild, useUpdateBuild } from '@/features/builds/builds.mutations'
import { useConfirm } from '@/components/confirm/confirm-dialog-provider'
import type { Build, BuildItemInput, CompatibilityResult } from '@/features/builds/builds.type'
import { getApiErrorMessage, getCompatibilityFeedback } from '@/lib/api-error'

type UseBuildEditorActionsOptions = {
  buildId: number | null
  isNew: boolean
  name: string
  items: BuildItemInput[]
  onUpdated: (build: Build) => void
  onInsightsFromBuild: (build: Pick<Build, 'compatibility' | 'completeness'>) => void
  onCompatibilityError: (compatibility: CompatibilityResult) => void
}

export function useBuildEditorActions({
  buildId,
  isNew,
  name,
  items,
  onUpdated,
  onInsightsFromBuild,
  onCompatibilityError,
}: UseBuildEditorActionsOptions) {
  const navigate = useNavigate()
  const { requestConfirmation } = useConfirm()
  const createBuild = useCreateBuild()
  const updateBuild = useUpdateBuild()
  const deleteBuild = useDeleteBuild()

  const [saveError, setSaveError] = useState<string | null>(null)

  const clearSaveError = useCallback(() => {
    setSaveError(null)
  }, [])

  const handleSave = async (): Promise<boolean> => {
    setSaveError(null)

    if (items.length === 0) {
      setSaveError('Aggiungi almeno un componente prima di salvare.')
      return false
    }

    const body = { name: name.trim() || 'Nuova configurazione', items }

    try {
      if (isNew) {
        const created = await createBuild.mutateAsync(body)
        onInsightsFromBuild(created)
        navigate(`/builds/${created.id}`, { replace: true })
        return true
      }

      if (buildId) {
        const updated = await updateBuild.mutateAsync({ id: buildId, body })
        onInsightsFromBuild(updated)
        onUpdated(updated)
        return true
      }
    } catch (err) {
      const compat = getCompatibilityFeedback(err)
      if (compat) {
        onCompatibilityError(compat)
      }
      setSaveError(getApiErrorMessage(err, 'Salvataggio non riuscito.'))
      return false
    }

    return false
  }

  const handleDelete = async () => {
    if (!buildId) return
    const confirmed = await requestConfirmation({
      title: 'Elimina configurazione',
      description: 'Eliminare questa configurazione?',
      confirmLabel: 'Elimina',
    })
    if (!confirmed) return

    await deleteBuild.mutateAsync(buildId)
    navigate('/builds')
  }

  const isSaving = createBuild.isPending || updateBuild.isPending

  return {
    saveError,
    clearSaveError,
    handleSave,
    handleDelete,
    isSaving,
    isDeleting: deleteBuild.isPending,
  }
}

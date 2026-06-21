/**
 * Route wrapper che monta BuildEditor per nuove o esistenti configurazioni.
 * Legge buildId e categoria iniziale dai parametri URL e valida l'identificativo.
 */
import { useParams, useSearchParams } from 'react-router'

import { InlineAlert } from '@/components/ui/alert'
import { BuildEditor } from '@/components/builds/build-editor/build-editor'

const BuildEditorPage = () => {
  const { buildId: buildIdParam } = useParams()
  const [searchParams] = useSearchParams()

  const isNew = !buildIdParam || buildIdParam === 'new'
  const buildId = isNew ? null : Number(buildIdParam)
  const categorySlug = searchParams.get('category')

  if (!isNew && (!Number.isFinite(buildId) || buildId <= 0)) {
    return <InlineAlert message="ID configurazione non valido." />
  }

  return (
    <BuildEditor
      key={isNew ? 'new' : buildId}
      buildId={isNew ? null : buildId}
      initialCategorySlug={categorySlug}
    />
  )
}

export default BuildEditorPage

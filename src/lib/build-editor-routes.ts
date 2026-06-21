/**
 * Helper di routing per l'editor configurazioni StackPC e redirect al login con stato from.
 * Costruisce path /builds/new con categoria preselezionata e gestisce accesso non autenticato.
 */
export function buildEditorPath(categorySlug?: string) {
  if (!categorySlug) {
    return '/builds/new'
  }

  return `/builds/new?category=${encodeURIComponent(categorySlug)}`
}

export function buildEditorLoginState(categorySlug?: string) {
  return { from: buildEditorPath(categorySlug) }
}

export function getEditorNavigation(isAuthenticated: boolean, categorySlug?: string) {
  const path = buildEditorPath(categorySlug)

  if (isAuthenticated) {
    return { to: path, state: undefined }
  }

  return { to: '/login', state: buildEditorLoginState(categorySlug) }
}

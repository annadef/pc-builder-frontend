/**
 * Layout con AppShell, guard di autenticazione e outlet per route pubbliche/private/admin.
 * Gestisce redirect login, layout auth a card e protezione delle sezioni riservate.
 */
import { useEffect } from 'react'
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router'

import { AppShell } from '@/components/layout/app-shell'
import { Card } from '@/components/ui/card'
import { useAuthStore } from '@/features/auth/auth.store'
import { useAuthSession } from '@/features/auth/use-auth-session'

type AppShellLayoutMode = 'public' | 'private' | 'admin' | 'auth'

type AppShellLayoutProps = {
  mode: AppShellLayoutMode
}

const AppShellLayout = ({ mode }: AppShellLayoutProps) => {
  const location = useLocation()
  const navigate = useNavigate()
  const token = useAuthStore((s) => s.token)
  const { user, isAuthenticated } = useAuthSession()

  useEffect(() => {
    if (mode === 'auth' && token) {
      navigate('/')
    }
  }, [mode, navigate, token])

  if (mode === 'auth') {
    if (token) return null

    return (
      <AppShell variant="auth">
        <Card className="w-full border-none shadow-md sm:max-w-lg">
          <Outlet />
        </Card>
      </AppShell>
    )
  }

  if (mode === 'private' && !isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (mode === 'admin') {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />
    }

    if (!user?.is_admin) {
      return <Navigate to="/builds" replace />
    }
  }

  return (
    <AppShell>
      <Outlet />
    </AppShell>
  )
}

export default AppShellLayout

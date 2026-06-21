/**
 * Home principale di StackPC: hub utente autenticato o home visitatore.
 * Sceglie tra DashboardUserHub e DashboardGuestHome in base alla sessione.
 */
import { DashboardGuestHome } from '@/components/dashboard/dashboard-guest-home'
import { DashboardUserHub } from '@/components/dashboard/dashboard-user-hub'
import { useAuthState } from '@/features/auth/use-auth-session'

const DashboardPage = () => {
  const { isAuthenticated } = useAuthState()

  if (isAuthenticated) {
    return <DashboardUserHub />
  }

  return <DashboardGuestHome />
}

export default DashboardPage

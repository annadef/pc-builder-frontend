/**
 * Pagina di accesso con layout card auth.
 * Incapsula LoginForm e link verso la registrazione per nuovi utenti StackPC.
 */
import { Link } from 'react-router'

import LoginForm from '@/components/auth/login-form'
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const LoginPage = () => {
  return (
    <>
      <CardHeader>
        <CardTitle className="text-2xl">Accedi</CardTitle>
        <CardDescription>Accedi per configurare e salvare il tuo PC.</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <LoginForm />

        <p className="text-center text-sm text-muted-foreground">
          Non hai un account?{' '}
          <Link to="/register" className="text-foreground hover:underline">
            Registrati
          </Link>
        </p>
      </CardContent>
    </>
  )
}

export default LoginPage

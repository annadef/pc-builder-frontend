/**
 * Pagina di registrazione account con layout card auth.
 * Incapsula RegisterForm e link verso la pagina di accesso esistente.
 */
import { Link } from 'react-router'

import RegisterForm from '@/components/auth/register-form'
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const RegisterPage = () => {
  return (
    <>
      <CardHeader>
        <CardTitle className="text-2xl">Registrati</CardTitle>
        <CardDescription>Crea un account per salvare le tue configurazioni.</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <RegisterForm />

        <p className="text-center text-sm text-muted-foreground">
          Hai già un account?{' '}
          <Link to="/login" className="text-foreground hover:underline">
            Accedi
          </Link>
        </p>
      </CardContent>
    </>
  )
}

export default RegisterPage

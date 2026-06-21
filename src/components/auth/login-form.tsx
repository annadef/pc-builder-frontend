/**
 * Form di accesso con validazione Zod e redirect post-login.
 * Invia le credenziali ad AuthService e ripristina la route richiesta dall'utente.
 */
import { zodResolver } from '@hookform/resolvers/zod'
import { KeyRoundIcon, Loader2Icon } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { loginSchema, type LoginInput } from '@/features/auth/auth.schema'
import { AuthService } from '@/features/auth/auth.service'
import { getApiErrorMessage } from '@/lib/api-error'

export default function LoginForm() {
  const navigate = useNavigate()
  const location = useLocation()

  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/builds'

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  async function onSubmit(values: LoginInput) {
    try {
      await AuthService.login(values)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      form.setError('root', {
        message: getApiErrorMessage(err, 'Accesso non riuscito.'),
      })
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="test@example.com"
          aria-invalid={Boolean(form.formState.errors.email)}
          {...form.register('email')}
        />
        <FieldError>{form.formState.errors.email?.message}</FieldError>
      </Field>

      <Field>
        <FieldLabel htmlFor="password">Password</FieldLabel>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="********"
          aria-invalid={Boolean(form.formState.errors.password)}
          {...form.register('password')}
        />
        <FieldError>{form.formState.errors.password?.message}</FieldError>
      </Field>

      <FieldError>{form.formState.errors.root?.message}</FieldError>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? (
          <Loader2Icon className="animate-spin" />
        ) : (
          <KeyRoundIcon />
        )}
        {form.formState.isSubmitting ? 'Accesso in corso...' : 'Accedi'}
      </Button>
    </form>
  )
}

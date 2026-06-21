/**
 * Form di registrazione nuovo utente con validazione Zod.
 * Crea l'account tramite AuthService e reindirizza alla dashboard dopo il successo.
 */
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2Icon, UserPlusIcon } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { registerSchema, type RegisterInput } from '@/features/auth/auth.schema'
import { AuthService } from '@/features/auth/auth.service'
import { getApiErrorMessage } from '@/lib/api-error'

export default function RegisterForm() {
  const navigate = useNavigate()

  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  })

  async function onSubmit(values: RegisterInput) {
    try {
      await AuthService.register(values)
      navigate('/builds', { replace: true })
    } catch (err) {
      form.setError('root', {
        message: getApiErrorMessage(err, 'Registrazione non riuscita.'),
      })
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <Field>
        <FieldLabel htmlFor="name">Nome</FieldLabel>
        <Input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Mario Rossi"
          aria-invalid={Boolean(form.formState.errors.name)}
          {...form.register('name')}
        />
        <FieldError>{form.formState.errors.name?.message}</FieldError>
      </Field>

      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="mario@example.com"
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
          autoComplete="new-password"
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
          <UserPlusIcon />
        )}
        {form.formState.isSubmitting ? 'Registrazione...' : 'Crea account'}
      </Button>
    </form>
  )
}

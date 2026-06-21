/**
 * Schemi Zod per i form di login e registrazione StackPC con messaggi di validazione in italiano.
 * Esporta i tipi inferiti usati dal servizio auth e dalle pagine pubbliche.
 */
import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().min(1, 'Email obbligatoria').email('Email non valida'),
  password: z.string().min(1, 'Password obbligatoria'),
})

export const registerSchema = z.object({
  name: z.string().min(1, 'Nome obbligatorio').max(255, 'Nome troppo lungo'),
  email: z.string().min(1, 'Email obbligatoria').email('Email non valida'),
  password: z
    .string()
    .min(8, 'La password deve essere di almeno 8 caratteri'),
})

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>

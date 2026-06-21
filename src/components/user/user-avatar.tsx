/**
 * Avatar con iniziali dell'utente corrente, basato sul primitivo Avatar.
 * Usato nel menu utente e nell'intestazione della dashboard autenticata.
 */
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

const textSizeClasses = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-2xl',
} as const

const avatarSizeMap = {
  sm: 'sm' as const,
  md: 'default' as const,
  lg: 'lg' as const,
}

function getUserInitials(name?: string | null, email?: string | null): string {
  const trimmedName = name?.trim()

  if (trimmedName) {
    const parts = trimmedName.split(/\s+/).filter(Boolean)

    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
    }

    return trimmedName.slice(0, 2).toUpperCase()
  }

  const localPart = email?.trim().split('@')[0] ?? ''
  if (localPart.length >= 2) {
    return localPart.slice(0, 2).toUpperCase()
  }

  return localPart.slice(0, 1).toUpperCase() || '?'
}

type UserAvatarProps = {
  name?: string | null
  email?: string | null
  isAdmin?: boolean
  size?: keyof typeof textSizeClasses
  className?: string
}

export function UserAvatar({
  name,
  email,
  isAdmin = false,
  size = 'md',
  className,
}: UserAvatarProps) {
  const displayName = name?.trim() || email?.trim() || 'Utente'
  const initials = getUserInitials(name, email)

  return (
    <Avatar
      size={avatarSizeMap[size]}
      className={cn(
        'border-2 font-semibold tracking-tight text-white shadow-brick-sm after:hidden',
        isAdmin
          ? 'border-black/20 bg-black dark:border-white/15 dark:bg-black'
          : 'border-brick-cpu-stud bg-brick-cpu',
        className,
      )}
      aria-label={`Avatar di ${displayName}`}
    >
      <AvatarFallback className={cn('bg-transparent text-inherit', textSizeClasses[size])}>
        {initials}
      </AvatarFallback>
    </Avatar>
  )
}

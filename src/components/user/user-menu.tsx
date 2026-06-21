/**
 * Menu dropdown dell'utente autenticato con nome, email e azione di logout.
 * Mostrato nella top bar quando la sessione StackPC è attiva.
 */
import { LogOutIcon } from 'lucide-react'

import { shellSurfaceClass } from '@/components/layout/shell-styles'
import { UserAvatar } from '@/components/user/user-avatar'
import { Button, buttonDestructiveBrickClassName } from '@/components/ui/button'
import { AuthService } from '@/features/auth/auth.service'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

type UserMenuProps = {
  name?: string | null
  email?: string | null
  isAdmin?: boolean
  className?: string
}

export function UserMenu({ name, email, isAdmin = false, className }: UserMenuProps) {
  const displayName = name?.trim() || email?.trim() || 'Utente'

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Menu utente · ${displayName}`}
        className={cn(
          'rounded-full outline-none transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          className,
        )}
      >
        <UserAvatar name={name} email={email} isAdmin={isAdmin} size="md" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className={cn(shellSurfaceClass, 'w-60 rounded-2xl border-2 p-2 shadow-brick dark:border-white/12')}
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="rounded-xl bg-muted/40 px-3 py-2.5 font-normal">
            <span className="block truncate text-sm font-semibold text-foreground">{displayName}</span>
            {email ? (
              <span className="block truncate text-xs text-muted-foreground">{email}</span>
            ) : null}
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <div className="mt-2">
          <Button
            type="button"
            variant="brick-outline"
            className={cn('w-full', buttonDestructiveBrickClassName)}
            onClick={() => void AuthService.logout()}
          >
            <LogOutIcon />
            Esci
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

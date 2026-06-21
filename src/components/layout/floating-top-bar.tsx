/**
 * Barra superiore flottante con link auth, menu utente e toggle tema.
 * Visibile nel guscio principale per navigazione rapida e gestione sessione.
 */
import { Link } from 'react-router'
import { KeyRoundIcon, UserPlusIcon } from 'lucide-react'

import { shellPillClass, shellPillPaddingClass } from '@/components/layout/shell-styles'
import { ModeToggle } from '@/components/theme/mode-toggle'
import { UserMenu } from '@/components/user/user-menu'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type FloatingTopBarProps = {
  isAuthenticated: boolean
  userName?: string | null
  userEmail?: string | null
  isAdmin?: boolean
  className?: string
}

export function FloatingTopBar({
  isAuthenticated,
  userName,
  userEmail,
  isAdmin = false,
  className,
}: FloatingTopBarProps) {
  return (
    <header
      className={cn(
        shellPillClass,
        shellPillPaddingClass,
        'flex w-full shrink-0 items-center justify-between',
        className,
      )}
    >
      <Link
        to="/"
        className="group flex min-w-0 items-center gap-2 no-underline"
        aria-label="StackPC — torna alla home"
      >
        <span className="flex shrink-0 items-center justify-center transition-transform group-hover:scale-105">
          <img
            src="/favicon.svg"
            alt=""
            aria-hidden
            width={32}
            height={32}
            className="size-8 object-contain"
          />
        </span>
        <span className="truncate text-base font-black tracking-tight text-foreground sm:text-lg">
          Stack
          <span className="text-brick-brand">PC</span>
        </span>
      </Link>

      <div className="flex items-center gap-1.5">
        {isAuthenticated ? (
          <>
            <UserMenu name={userName} email={userEmail} isAdmin={isAdmin} />
            <ModeToggle />
          </>
        ) : (
          <>
            <Button
              render={<Link to="/login" />}
              nativeButton={false}
              variant="brick-outline"
            >
              <KeyRoundIcon />
              Accedi
            </Button>
            <Button
              render={<Link to="/register" />}
              nativeButton={false}
              variant="brick"
              className="hidden sm:inline-flex"
            >
              <UserPlusIcon />
              Registrati
            </Button>
            <ModeToggle />
          </>
        )}
      </div>
    </header>
  )
}

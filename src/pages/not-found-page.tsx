/**
 * Pagina 404 mostrata quando la route richiesta non esiste in StackPC.
 * Offre navigazione verso home, catalogo o dashboard con stile coerente all'app.
 */
import { Link } from 'react-router'
import { BookOpenIcon, HomeIcon } from 'lucide-react'

import { SectionBadge } from '@/components/layout/section-badge'
import {
  shellContentPlateClass,
  shellLayoutContentTrackClass,
} from '@/components/layout/shell-styles'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const NotFoundPage = () => {
  return (
    <div className={cn(shellLayoutContentTrackClass, 'flex min-h-screen items-center py-4 md:py-6')}>
      <div className={cn(shellContentPlateClass, 'w-full')}>
        <div className="mx-auto flex max-w-lg flex-col items-center gap-5 py-10 text-center md:py-14">
          <SectionBadge>StackPC · 404</SectionBadge>

          <p
            className="text-7xl font-black leading-none tracking-tight text-brick-cpu md:text-8xl"
            aria-hidden
          >
            404
          </p>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Pagina non trovata</h1>
            <p className="text-sm text-muted-foreground md:text-base">
              Il percorso che hai aperto non esiste o non è più disponibile.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center">
            <Button render={<Link to="/" />} nativeButton={false} variant="brick">
              <HomeIcon />
              Torna alla home
            </Button>
            <Button render={<Link to="/catalog" />} nativeButton={false} variant="brick-outline">
              <BookOpenIcon />
              Sfoglia catalogo
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage

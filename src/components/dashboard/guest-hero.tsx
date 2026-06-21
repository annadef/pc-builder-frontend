/**
 * Sezione hero della home per visitatori non autenticati in StackPC.
 * Presenta il configuratore PC con CTA verso catalogo, editor e registrazione.
 */
import { Link } from 'react-router'
import { BookOpenIcon, WrenchIcon } from 'lucide-react'

import { SectionBadge } from '@/components/layout/section-badge'
import { shellHeroHoleClass } from '@/components/layout/shell-styles'
import { Button } from '@/components/ui/button'
import { buildEditorLoginState } from '@/lib/build-editor-routes'
import { cn } from '@/lib/utils'

export function GuestHero() {
  return (
    <section className={cn(shellHeroHoleClass, 'relative isolate')}>
      <div className="app-hero-fog pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative min-h-[20rem] md:min-h-[24rem]">
        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-4 px-6 py-12 text-center md:px-8 md:py-16">
          <SectionBadge
            className="px-3.5 py-1 text-xs md:px-4 md:py-1.5 md:text-sm dark:border-brick-brand/55 dark:bg-brick-brand/22"
          >
            StackPC · Configuratore PC
          </SectionBadge>
          <h1 className="text-4xl font-bold tracking-tight [text-shadow:0_1px_0_rgb(255_255_255/1),0_2px_18px_rgb(255_255_255/0.9)] md:text-5xl dark:text-white dark:[text-shadow:0_2px_24px_rgb(0_0_0/0.85)]">
            Progetta e salva la tua configurazione
          </h1>
          <p className="max-w-xl text-base font-semibold text-foreground/95 [text-shadow:0_1px_0_rgb(255_255_255/1),0_2px_14px_rgb(255_255_255/0.85)] md:text-lg dark:font-medium dark:text-white/90 dark:[text-shadow:0_1px_12px_rgb(0_0_0/0.75)]">
            Scegli i componenti per categoria, verifica compatibilità e prezzo in tempo reale.
          </p>
          <div className="flex w-full max-w-xs flex-col gap-3 pt-2 sm:max-w-none sm:flex-row sm:justify-center">
            <Button
              render={<Link to="/login" state={buildEditorLoginState()} />}
              nativeButton={false}
              variant="brick"
              className="w-full sm:w-auto"
            >
              <WrenchIcon />
              Nuova configurazione
            </Button>
            <Button
              render={<Link to="/catalog" />}
              nativeButton={false}
              variant="brick-outline"
              className="w-full sm:w-auto"
            >
              <BookOpenIcon />
              Esplora il catalogo
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

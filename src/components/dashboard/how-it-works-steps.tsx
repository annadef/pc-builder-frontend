/**
 * Tre passaggi illustrati che spiegano come funziona il configuratore StackPC.
 * Mostrato nella home visitatori tra hero e workbench delle categorie.
 */
import { shellBrandAccentClass, shellContentCardClass } from '@/components/layout/shell-styles'
import { SectionBadge } from '@/components/layout/section-badge'
import { cn } from '@/lib/utils'
import { ClipboardCheckIcon, MousePointerClickIcon, PackageOpenIcon } from 'lucide-react'

const steps = [
  {
    step: '01',
    title: 'Scegli le categorie',
    description:
      'Parti da processore, scheda video, memoria e dagli altri componenti essenziali del tuo PC.',
    Icon: PackageOpenIcon,
  },
  {
    step: '02',
    title: 'Verifica la compatibilità',
    description:
      'Il configuratore controlla socket, memoria, alimentatore e slot PCIe mentre componi la configurazione.',
    Icon: MousePointerClickIcon,
  },
  {
    step: '03',
    title: 'Salva ed esporta',
    description:
      'Memorizza la configurazione, genera un preventivo aggiornato ed esportalo in HTML o CSV.',
    Icon: ClipboardCheckIcon,
  },
] as const

export function HowItWorksSteps() {
  return (
    <section className="space-y-5" aria-labelledby="how-it-works-title">
      <div className="space-y-1">
        <SectionBadge variant="eyebrow">Guida rapida</SectionBadge>
        <h2 id="how-it-works-title" className="text-xl font-bold tracking-tight md:text-2xl">
          Come funziona
        </h2>
      </div>

      <ol className="grid gap-4 md:grid-cols-3">
        {steps.map(({ step, title, description, Icon }) => (
          <li key={step} className={shellContentCardClass}>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <span
                  className={cn(
                    'flex size-11 shrink-0 items-center justify-center rounded-lg border-2 shadow-brick-sm',
                    shellBrandAccentClass,
                  )}
                >
                  <Icon className="size-5" strokeWidth={2.25} />
                </span>
                <span className="text-xs font-bold tabular-nums text-muted-foreground">{step}</span>
              </div>
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

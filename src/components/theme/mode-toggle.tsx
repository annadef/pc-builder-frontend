/**
 * Toggle per passare tra tema chiaro e scuro nella top bar dell'app.
 * Usa un dropdown con opzioni radio e lo stile visivo brick di StackPC.
 */
import { MoonIcon, SunIcon } from 'lucide-react'

import { shellSurfaceClass } from '@/components/layout/shell-styles'
import { useTheme } from '@/components/theme/theme-provider'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

const themeOptions = [
  { value: 'light' as const, label: 'Chiaro', icon: SunIcon },
  { value: 'dark' as const, label: 'Scuro', icon: MoonIcon },
]

const themeMenuItemClassName = cn(
  'rounded-xl border-2 border-transparent px-3 py-2 pr-3 font-medium text-foreground',
  'focus:bg-transparent focus:**:text-inherit',
  'data-highlighted:data-unchecked:bg-muted/60 data-highlighted:data-unchecked:text-muted-foreground',
  'dark:data-highlighted:data-unchecked:bg-muted/80',
  'data-checked:border-black/15 data-checked:bg-brick-yellow data-checked:text-brick-yellow-foreground data-checked:shadow-brick-sm',
  'dark:data-checked:border-white/15',
  'focus:data-checked:bg-brick-yellow focus:data-checked:text-brick-yellow-foreground focus:data-checked:**:text-brick-yellow-foreground',
  'data-highlighted:data-checked:bg-brick-yellow data-highlighted:data-checked:text-brick-yellow-foreground data-highlighted:data-checked:**:text-brick-yellow-foreground',
  '[&_[data-slot=dropdown-menu-radio-item-indicator]]:hidden',
)

const themeToggleTriggerClassName = cn(
  'relative inline-flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-transparent text-muted-foreground',
  'hover:text-muted-foreground focus:text-muted-foreground focus-visible:text-muted-foreground',
  'data-popup-open:text-muted-foreground data-pressed:text-muted-foreground',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
)

export function ModeToggle() {
  const { theme, setTheme } = useTheme()
  const selectedTheme = theme === 'system' ? 'light' : theme

  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Cambia tema" className={themeToggleTriggerClassName}>
        <SunIcon className="size-5 scale-100 rotate-0 text-current transition-[transform] dark:scale-0 dark:-rotate-90" />
        <MoonIcon className="absolute size-5 scale-0 rotate-90 text-current transition-[transform] dark:scale-100 dark:rotate-0" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className={cn(shellSurfaceClass, 'min-w-44 rounded-2xl border-2 p-1.5 shadow-brick dark:border-white/12')}
      >
        <DropdownMenuRadioGroup
          value={selectedTheme}
          onValueChange={(value) => setTheme(value as 'light' | 'dark')}
        >
          {themeOptions.map(({ value, label, icon: Icon }) => (
            <DropdownMenuRadioItem key={value} value={value} className={themeMenuItemClassName}>
              <Icon className="size-4 shrink-0" />
              {label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps, ReactNode } from 'react'

import { cn } from '@/lib/utils'

const alertVariants = cva(
  'relative grid w-full items-start gap-y-0.5 rounded-xl border-2 px-4 py-3 text-sm shadow-brick-sm has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-3 grid-cols-[0_1fr] [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current',
  {
    variants: {
      variant: {
        default: 'border-black/10 bg-card text-foreground dark:border-white/12',
        destructive:
          'border-destructive/25 bg-destructive-surface text-destructive dark:border-destructive/30 dark:bg-destructive-surface',
        warning:
          'border-warning/30 bg-warning-surface text-warning-foreground dark:border-warning/25',
        success: 'border-brick-brand/30 bg-brick-brand/10 text-brick-brand dark:border-brick-brand/35',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function Alert({
  className,
  variant = 'default',
  ...props
}: ComponentProps<'div'> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-title"
      className={cn('col-start-2 font-semibold leading-snug tracking-tight', className)}
      {...props}
    />
  )
}

function AlertDescription({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn('col-start-2 text-sm [&_p]:leading-relaxed', className)}
      {...props}
    />
  )
}

type InlineAlertProps = {
  message?: string | null
  variant?: VariantProps<typeof alertVariants>['variant']
  className?: string
  icon?: ReactNode
  title?: string
}

function InlineAlert({
  message,
  variant = 'destructive',
  className,
  icon,
  title,
}: InlineAlertProps) {
  if (!message) {
    return null
  }

  return (
    <Alert variant={variant} className={className}>
      {icon}
      {title ? <AlertTitle>{title}</AlertTitle> : null}
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  )
}

export { Alert, AlertDescription, InlineAlert }

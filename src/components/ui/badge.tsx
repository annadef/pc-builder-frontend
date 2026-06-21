import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        destructive:
          "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
        outline:
          "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
        ghost:
          "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-primary underline-offset-4 hover:underline",
        brand:
          "h-auto rounded-full border-2 border-brick-brand/40 bg-brick-brand/20 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brick-brand shadow-brick-sm backdrop-blur-sm dark:border-brick-brand/45 dark:bg-brick-brand/18",
        eyebrow:
          "h-auto rounded-none border-0 bg-transparent px-0 py-0 text-xs font-bold uppercase tracking-widest text-muted-foreground shadow-none",
        buildComplete:
          "h-auto rounded-full border-2 border-brick-brand/40 bg-brick-brand/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brick-brand dark:border-brick-brand/50 dark:bg-brick-brand/25",
        buildSaved:
          "h-auto rounded-full border-2 border-brick-yellow/35 bg-brick-yellow/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brick-yellow-foreground dark:border-brick-yellow/40 dark:bg-brick-yellow/15 dark:text-warning",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge }

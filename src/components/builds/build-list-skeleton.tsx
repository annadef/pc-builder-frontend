/**
 * Placeholder skeleton per il caricamento dell'elenco configurazioni salvate.
 * Mostra una griglia di rettangoli animati in attesa dei dati delle build.
 */
import { Skeleton } from '@/components/ui/skeleton'

type BuildListSkeletonProps = {
  count?: number
  columns?: 'two' | 'three'
}

export function BuildListSkeleton({ count = 2, columns = 'two' }: BuildListSkeletonProps) {
  return (
    <div
      className={
        columns === 'three'
          ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
          : 'grid gap-4 sm:grid-cols-2'
      }
    >
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton key={index} className="h-32 rounded-xl" />
      ))}
    </div>
  )
}

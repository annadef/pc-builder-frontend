import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useContext,
} from 'react'

import { cn } from '@/lib/utils'

const DataTableLabelsContext = createContext<string[]>([])

function resolveHeaderLabels(headers: ReactNode[], headerLabels?: string[]): string[] {
  if (headerLabels?.length) {
    return headerLabels
  }

  return headers.map((header, index) => {
    if (typeof header === 'string') return header
    if (typeof header === 'number') return String(header)
    return `Colonna ${index + 1}`
  })
}

type DataTableProps = {
  headers: ReactNode[]
  headerLabels?: string[]
  children: ReactNode
  className?: string
}

export function DataTable({ headers, headerLabels, children, className }: DataTableProps) {
  const labels = resolveHeaderLabels(headers, headerLabels)

  return (
    <DataTableLabelsContext.Provider value={labels}>
      <div
        className={cn(
          'max-md:overflow-visible md:overflow-x-auto md:rounded-xl md:border-2 md:border-black/10 md:shadow-brick-sm',
          className,
        )}
      >
        <table className="w-full max-md:min-w-0 border-collapse text-sm md:min-w-[640px]">
          <thead className="max-md:hidden">
            <tr className="border-b border-black/10 bg-muted/40">
              {headers.map((header, index) => (
                <th key={index} className="px-4 py-3 text-left font-semibold">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="max-md:block max-md:space-y-3">{children}</tbody>
        </table>
      </div>
    </DataTableLabelsContext.Provider>
  )
}

type DataTableRowProps = {
  children: ReactNode
}

export function DataTableRow({ children }: DataTableRowProps) {
  const labels = useContext(DataTableLabelsContext)

  return (
    <tr
      className={cn(
        'border-b border-black/5 hover:bg-muted/20 max-md:border-0',
        'max-md:block max-md:rounded-xl max-md:border-2 max-md:border-black/10 max-md:bg-card max-md:p-4 max-md:shadow-brick-sm max-md:hover:bg-card dark:max-md:border-white/10',
      )}
    >
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) return child

        return cloneElement(child as ReactElement<DataTableCellProps>, {
          label: labels[index],
        })
      })}
    </tr>
  )
}

type DataTableCellProps = {
  children: ReactNode
  className?: string
  label?: string
}

export function DataTableCell({ children, className, label }: DataTableCellProps) {
  return (
    <td
      data-label={label}
      className={cn(
        'px-4 py-3 align-middle',
        label &&
          'max-md:flex max-md:items-start max-md:justify-between max-md:gap-4 max-md:border-b max-md:border-black/5 max-md:px-0 max-md:py-2.5 max-md:last:border-b-0 dark:max-md:border-white/10',
        label &&
          'max-md:before:shrink-0 max-md:before:font-semibold max-md:before:text-muted-foreground max-md:before:content-[attr(data-label)]',
        className,
      )}
    >
      <div className={cn(label && 'max-md:min-w-0 max-md:text-right')}>{children}</div>
    </td>
  )
}

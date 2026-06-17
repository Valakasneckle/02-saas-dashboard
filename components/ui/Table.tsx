import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

export interface TableColumn<T extends object> {
  key: keyof T | string
  label: string
  align?: 'left' | 'center' | 'right'
  render?: (value: unknown, row: T) => ReactNode
}

interface TableProps<T extends object> {
  columns: TableColumn<T>[]
  data: T[]
  className?: string
  emptyMessage?: string
}

const alignClass = { left: 'text-left', center: 'text-center', right: 'text-right' }

export function Table<T extends object>({
  columns,
  data,
  className,
  emptyMessage = 'No data available',
}: TableProps<T>) {
  if (!data.length) {
    return (
      <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
        {emptyMessage}
      </div>
    )
  }

  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100 dark:border-slate-800">
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className={cn(
                  'py-3 px-4 first:pl-0 last:pr-0 text-xs font-medium text-slate-400 dark:text-slate-500',
                  alignClass[col.align ?? 'left']
                )}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
          {data.map((row, i) => (
            <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
              {columns.map((col) => {
                const val = (row as Record<string, unknown>)[col.key as string]
                return (
                  <td
                    key={String(col.key)}
                    className={cn(
                      'py-3 px-4 first:pl-0 last:pr-0 text-slate-700 dark:text-slate-300',
                      alignClass[col.align ?? 'left']
                    )}
                  >
                    {col.render ? col.render(val, row) : String(val ?? '')}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

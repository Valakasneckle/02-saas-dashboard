'use client'

import { cn } from '@/lib/utils'
import { ChevronDown, ChevronsUpDown, ChevronUp, Inbox } from 'lucide-react'
import { ReactNode, useState } from 'react'
import { SkeletonTable } from './Skeleton'

export interface Column<T> {
  key: keyof T | string
  label: string
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
  width?: string
  render?: (value: unknown, row: T) => ReactNode
}

interface DataTableProps<T extends Record<string, unknown>> {
  columns: Column<T>[]
  data: T[]
  isLoading?: boolean
  emptyTitle?: string
  emptyDescription?: string
  skeletonRows?: number
  className?: string
  onRowClick?: (row: T) => void
}

type SortDirection = 'asc' | 'desc' | null

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  isLoading,
  emptyTitle = 'No data found',
  emptyDescription = 'There are no records to display.',
  skeletonRows = 5,
  className,
  onRowClick,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<SortDirection>(null)

  function handleSort(key: string) {
    if (sortKey !== key) {
      setSortKey(key)
      setSortDir('asc')
    } else if (sortDir === 'asc') {
      setSortDir('desc')
    } else if (sortDir === 'desc') {
      setSortKey(null)
      setSortDir(null)
    }
  }

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey || !sortDir) return 0
    const va = a[sortKey]
    const vb = b[sortKey]
    if (va == null) return 1
    if (vb == null) return -1
    if (typeof va === 'number' && typeof vb === 'number') {
      return sortDir === 'asc' ? va - vb : vb - va
    }
    return sortDir === 'asc'
      ? String(va).localeCompare(String(vb))
      : String(vb).localeCompare(String(va))
  })

  function SortIcon({ colKey }: { colKey: string }) {
    if (sortKey !== colKey) return <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400" />
    if (sortDir === 'asc') return <ChevronUp className="w-3.5 h-3.5 text-blue-500" />
    return <ChevronDown className="w-3.5 h-3.5 text-blue-500" />
  }

  const alignClass = { left: 'text-left', center: 'text-center', right: 'text-right' }

  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100 dark:border-slate-800">
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className={cn(
                  'py-3 px-4 first:pl-0 last:pr-0 text-xs font-medium text-slate-400 dark:text-slate-500 whitespace-nowrap',
                  alignClass[col.align ?? 'left'],
                  col.sortable && 'cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 select-none'
                )}
                style={col.width ? { width: col.width } : undefined}
                onClick={col.sortable ? () => handleSort(String(col.key)) : undefined}
              >
                <span className="inline-flex items-center gap-1">
                  {col.label}
                  {col.sortable && <SortIcon colKey={String(col.key)} />}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={columns.length} className="py-4">
                <SkeletonTable rows={skeletonRows} />
              </td>
            </tr>
          ) : sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3">
                    <Inbox className="w-6 h-6 text-slate-400 dark:text-slate-500" />
                  </div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{emptyTitle}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-xs">{emptyDescription}</p>
                </div>
              </td>
            </tr>
          ) : (
            sortedData.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className={cn(
                  'border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors',
                  onRowClick && 'cursor-pointer'
                )}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {columns.map((col) => {
                  const rawVal = row[col.key as string]
                  return (
                    <td
                      key={String(col.key)}
                      className={cn(
                        'py-3 px-4 first:pl-0 last:pr-0 text-slate-700 dark:text-slate-300',
                        alignClass[col.align ?? 'left']
                      )}
                    >
                      {col.render ? col.render(rawVal, row) : String(rawVal ?? '')}
                    </td>
                  )
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

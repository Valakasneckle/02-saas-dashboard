import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number, compact = false): string {
  if (compact && value >= 1000) {
    if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`
    return `$${(value / 1000).toFixed(1)}K`
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatNumber(value: number, compact = false): string {
  if (compact && value >= 1000) {
    if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`
    return `${(value / 1000).toFixed(1)}K`
  }
  return new Intl.NumberFormat('en-US').format(value)
}

export function formatPercentage(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function getChangeColor(change: number, inverse = false): string {
  if (change === 0) return 'text-slate-500'
  const positive = inverse ? change < 0 : change > 0
  return positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'
}

export function getChangeBgColor(change: number, inverse = false): string {
  if (change === 0) return 'bg-slate-100 dark:bg-slate-800'
  const positive = inverse ? change < 0 : change > 0
  return positive
    ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
    : 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400'
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

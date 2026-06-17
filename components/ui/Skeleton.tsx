import { cn } from '@/lib/utils'
import { HTMLAttributes } from 'react'

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  width?: string | number
  height?: string | number
  rounded?: boolean
  circle?: boolean
  lines?: number
}

export function Skeleton({
  className,
  width,
  height,
  rounded = false,
  circle = false,
  lines,
  style,
  ...props
}: SkeletonProps) {
  if (lines && lines > 1) {
    return (
      <div className="flex flex-col gap-2">
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton
            key={i}
            className={cn(
              'skeleton rounded',
              i === lines - 1 && 'w-4/5',
              className
            )}
            height={height ?? 16}
            style={style}
          />
        ))}
      </div>
    )
  }

  return (
    <div
      className={cn(
        'skeleton',
        circle ? 'rounded-full' : rounded ? 'rounded-full' : 'rounded',
        className
      )}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height ?? '16px',
        ...style,
      }}
      {...props}
    />
  )
}

export function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <Skeleton width={120} height={16} />
        <Skeleton width={40} height={40} circle />
      </div>
      <Skeleton width={140} height={32} className="mb-2" />
      <Skeleton width={100} height={14} />
    </div>
  )
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      <div className="flex gap-4 pb-2 border-b border-slate-100 dark:border-slate-800">
        {[200, 160, 120, 100, 80].map((w, i) => (
          <Skeleton key={i} width={w} height={12} />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4 items-center">
          <div className="flex items-center gap-3">
            <Skeleton width={32} height={32} circle />
            <Skeleton width={120} height={14} />
          </div>
          <Skeleton width={140} height={14} />
          <Skeleton width={80} height={24} rounded />
          <Skeleton width={80} height={14} />
        </div>
      ))}
    </div>
  )
}

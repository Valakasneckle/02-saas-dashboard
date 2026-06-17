import { cn, getChangeBgColor } from '@/lib/utils'
import type { KpiMetric } from '@/types'
import { Minus, TrendingDown, TrendingUp } from 'lucide-react'
import { Card } from './Card'
import { Skeleton } from './Skeleton'

interface StatCardProps {
  metric: KpiMetric
  loading?: boolean
}

const iconColorMap: Record<string, string> = {
  DollarSign: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
  Users: 'bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400',
  TrendingDown: 'bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400',
  Activity: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
}

export function StatCard({ metric, loading }: StatCardProps) {
  if (loading) {
    return (
      <Card className="animate-pulse">
        <div className="flex items-start justify-between mb-3">
          <div className="space-y-2">
            <Skeleton width={100} height={12} />
            <Skeleton width={140} height={28} />
          </div>
          <Skeleton width={40} height={40} circle />
        </div>
        <Skeleton width={120} height={16} rounded />
      </Card>
    )
  }

  const iconBg = iconColorMap[metric.icon] ?? 'bg-slate-50 dark:bg-slate-800 text-slate-500'
  const isPositive = metric.change > 0
  const isNeutral = metric.change === 0
  const isInverseGood = metric.id === 'churn'

  const TrendIcon = isNeutral ? Minus : isPositive ? TrendingUp : TrendingDown
  const changeBg = getChangeBgColor(metric.change, isInverseGood)

  return (
    <Card className="hover:shadow-card-hover transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">
            {metric.label}
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {metric.value}
          </p>
        </div>
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', iconBg)}>
          <TrendIcon className="w-5 h-5" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span
          className={cn(
            'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
            changeBg
          )}
        >
          <TrendIcon className="w-3 h-3" />
          {Math.abs(metric.change)}%
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400">{metric.changeLabel}</span>
      </div>
    </Card>
  )
}

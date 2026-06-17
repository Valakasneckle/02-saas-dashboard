'use client'

import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePlanUsage } from '@/lib/hooks/useTeam'
import { cn, formatNumber } from '@/lib/utils'

function UsageBar({ label, used, limit, unit }: { label: string; used: number; limit: number; unit: string }) {
  const percentage = Math.min((used / limit) * 100, 100)
  const isWarning = percentage >= 80
  const isCritical = percentage >= 95

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {typeof used === 'number' && used > 999
            ? formatNumber(used, true)
            : used}{' '}
          / {typeof limit === 'number' && limit > 999 ? formatNumber(limit, true) : limit} {unit}
        </span>
      </div>
      <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500',
            isCritical
              ? 'bg-red-500'
              : isWarning
                ? 'bg-amber-500'
                : 'bg-blue-500'
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex items-center justify-between">
        <span
          className={cn(
            'text-xs font-medium',
            isCritical
              ? 'text-red-500'
              : isWarning
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-slate-400 dark:text-slate-500'
          )}
        >
          {percentage.toFixed(0)}% used
        </span>
        {isWarning && !isCritical && (
          <span className="text-xs text-amber-600 dark:text-amber-400">Approaching limit</span>
        )}
        {isCritical && (
          <span className="text-xs text-red-500">Critical</span>
        )}
      </div>
    </div>
  )
}

export function BillingUsage() {
  const { data: usage, isLoading } = usePlanUsage()

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Plan Usage</CardTitle>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Pro Plan · Resets Jan 1</p>
        </div>
        <a href="/billing" className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline">
          Manage plan →
        </a>
      </CardHeader>

      {isLoading ? (
        <div className="space-y-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-1.5">
              <div className="flex justify-between">
                <Skeleton width={100} height={14} />
                <Skeleton width={80} height={14} />
              </div>
              <Skeleton height={8} className="rounded-full" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-5">
          {usage?.map((item) => (
            <UsageBar
              key={item.feature}
              label={item.feature}
              used={item.used}
              limit={item.limit}
              unit={item.unit}
            />
          ))}
        </div>
      )}
    </Card>
  )
}

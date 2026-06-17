import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { planUsage } from '@/data/metrics'
import { cn, formatNumber } from '@/lib/utils'

export function UsageCard() {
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
      <div className="space-y-5">
        {planUsage.map((item) => {
          const pct = Math.min((item.used / item.limit) * 100, 100)
          const isWarning = pct >= 80
          const isCritical = pct >= 95
          return (
            <div key={item.feature} className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{item.feature}</span>
                <span className="text-xs text-slate-500">
                  {item.used > 999 ? formatNumber(item.used, true) : item.used} / {item.limit > 999 ? formatNumber(item.limit, true) : item.limit} {item.unit}
                </span>
              </div>
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={cn('h-full rounded-full transition-all', isCritical ? 'bg-red-500' : isWarning ? 'bg-amber-500' : 'bg-blue-500')}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className={cn('text-xs font-medium', isCritical ? 'text-red-500' : isWarning ? 'text-amber-600' : 'text-slate-400')}>
                {pct.toFixed(0)}% used
              </span>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

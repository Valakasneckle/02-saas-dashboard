import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

interface PlanCardProps {
  name: string
  price: number
  features: string[]
  current?: boolean
  popular?: boolean
}

export function PlanCard({ name, price, features, current, popular }: PlanCardProps) {
  return (
    <Card className={cn('relative flex flex-col', current && 'border-blue-300 dark:border-blue-700 ring-1 ring-blue-200 dark:ring-blue-800')}>
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge variant="info" size="sm">Most Popular</Badge>
        </div>
      )}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">{name}</h3>
          {current && <Badge variant="success" dot size="sm">Current plan</Badge>}
        </div>
        <div className="flex items-baseline gap-1 mt-3">
          <span className="text-3xl font-bold text-slate-900 dark:text-white">${price}</span>
          <span className="text-sm text-slate-500">/month</span>
        </div>
      </div>
      <ul className="space-y-2.5 flex-1 mb-6">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <Check className="w-4 h-4 text-emerald-500 shrink-0" />{f}
          </li>
        ))}
      </ul>
      <Button variant={current ? 'outline' : 'primary'} fullWidth disabled={current}>
        {current ? 'Current plan' : `Upgrade to ${name}`}
      </Button>
    </Card>
  )
}

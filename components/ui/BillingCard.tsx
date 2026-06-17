import { cn } from '@/lib/utils'
import type { BillingPlan } from '@/types'
import { Check } from 'lucide-react'
import { Badge } from './Badge'
import { Button } from './Button'
import { Card } from './Card'

interface BillingCardProps {
  plan: BillingPlan
  onUpgrade?: (planId: string) => void
}

export function BillingCard({ plan, onUpgrade }: BillingCardProps) {
  return (
    <Card
      className={cn(
        'relative flex flex-col',
        plan.current && 'border-blue-300 dark:border-blue-700 ring-1 ring-blue-200 dark:ring-blue-800'
      )}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge variant="info" size="sm">Most Popular</Badge>
        </div>
      )}

      <div className="mb-5">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">{plan.name}</h3>
          {plan.current && <Badge variant="success" dot size="sm">Current plan</Badge>}
        </div>
        <div className="flex items-baseline gap-1 mt-3">
          <span className="text-3xl font-bold text-slate-900 dark:text-white">${plan.price}</span>
          <span className="text-sm text-slate-500 dark:text-slate-400">/month</span>
        </div>
      </div>

      <ul className="space-y-2.5 flex-1 mb-6">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <Check className="w-4 h-4 text-emerald-500 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>

      <Button
        variant={plan.current ? 'outline' : 'primary'}
        fullWidth
        onClick={() => onUpgrade?.(plan.id)}
        disabled={plan.current}
      >
        {plan.current ? 'Current plan' : `Upgrade to ${plan.name}`}
      </Button>
    </Card>
  )
}

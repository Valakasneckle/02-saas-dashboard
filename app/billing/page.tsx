'use client'

import { BillingSummary } from '@/components/billing/BillingSummary'
import { InvoiceTable } from '@/components/billing/InvoiceTable'
import { PlanCard } from '@/components/billing/PlanCard'
import { UsageCard } from '@/components/dashboard/UsageCard'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { billingPlans } from '@/data/invoices'
import { FadeIn } from '@/lib/motion'
import { CreditCard } from 'lucide-react'

export default function BillingPage() {
  return (
    <FadeIn className="space-y-6">
      <BillingSummary />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UsageCard />
        <Card>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-4">Payment Method</h3>
          <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 mb-4">
            <div className="w-12 h-8 rounded-md bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center">
              <CreditCard className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Visa ending in 4242</p>
              <p className="text-xs text-slate-400">Expires 04/2028</p>
            </div>
            <Badge variant="success" dot size="sm">Default</Badge>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Update card</Button>
            <Button variant="ghost" size="sm">Add new card</Button>
          </div>
        </Card>
      </div>

      <div>
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-4">Compare Plans</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {billingPlans.map((plan) => (
            <PlanCard key={plan.id} name={plan.name} price={plan.price} features={plan.features} current={plan.current} popular={plan.popular} />
          ))}
        </div>
      </div>

      <InvoiceTable />
    </FadeIn>
  )
}

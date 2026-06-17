'use client'

import { RevenueChart } from '@/components/dashboard/RevenueChart'
import { UserGrowthChart } from '@/components/dashboard/UserGrowthChart'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { Section } from '@/components/ui/Section'
import { conversionFunnel, trafficSources } from '@/data/chart-data'
import { FadeIn } from '@/lib/motion'
import { cn, formatNumber, formatPercentage } from '@/lib/utils'
import { TrendingDown, TrendingUp } from 'lucide-react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

const PIE_COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#f43f5e', '#06b6d4']

export function AnalyticsContent() {
  return (
    <FadeIn className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Visitors', value: '25,721', change: 14.2 },
          { label: 'Conversion Rate', value: '2.5%', change: 0.8 },
          { label: 'Avg. Session', value: '3m 42s', change: -5.1 },
          { label: 'Bounce Rate', value: '38.4%', change: -2.3 },
        ].map((item) => (
          <Card key={item.label}>
            <p className="text-xs text-slate-500 mb-1">{item.label}</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white mb-1">{item.value}</p>
            <div className={cn('flex items-center gap-1 text-xs font-medium', item.change > 0 ? 'text-emerald-600' : 'text-red-500')}>
              {item.change > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {Math.abs(item.change)}% vs last month
            </div>
          </Card>
        ))}
      </div>

      <Section title="Revenue Analytics" description="Monthly revenue and profit trends">
        <RevenueChart />
      </Section>

      <Section title="User Growth Analytics" description="Acquisition, retention, and churn">
        <UserGrowthChart />
      </Section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card padding="none">
          <div className="p-6 pb-2"><CardHeader className="mb-0"><CardTitle>Acquisition Sources</CardTitle></CardHeader></div>
          <div className="p-6 pt-2 flex flex-col sm:flex-row items-center gap-6">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={trafficSources} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="visitors" nameKey="source" strokeWidth={2}>
                  {trafficSources.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v: unknown) => formatNumber(v as number)} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {trafficSources.map((s, i) => (
                <div key={s.source} className="flex items-center gap-2 text-xs">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                  <span className="flex-1 text-slate-600">{s.source}</span>
                  <span className="font-semibold">{formatPercentage(s.percentage)}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader><CardTitle>Conversion Funnel</CardTitle></CardHeader>
          <div className="space-y-3">
            {conversionFunnel.map((step, i) => (
              <div key={step.name} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{i + 1}. {step.name}</span>
                  <span className="font-semibold tabular-nums">{formatNumber(step.value)}</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-blue-500" style={{ width: `${step.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </FadeIn>
  )
}

'use client'

import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { revenueChartData } from '@/data/chart-data'
import { formatCurrency } from '@/lib/utils'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis, YAxis,
} from 'recharts'

export function RevenueChart() {
  return (
    <Card padding="none">
      <div className="p-6 pb-2">
        <CardHeader className="mb-0">
          <CardTitle>Revenue Overview</CardTitle>
        </CardHeader>
        <p className="text-sm text-slate-500 dark:text-slate-400 -mt-2">Monthly revenue, expenses & profit</p>
      </div>
      <div className="p-6 pt-2">
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={revenueChartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => formatCurrency(v, true)} width={56} />
            <Tooltip formatter={(v: unknown) => formatCurrency(v as number)} />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} iconType="circle" iconSize={8} />
            <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} fill="url(#revGrad)" dot={false} />
            <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} fill="url(#profitGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

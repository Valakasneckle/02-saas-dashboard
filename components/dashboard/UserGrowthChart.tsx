'use client'

import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { userGrowthChartData } from '@/data/chart-data'
import { formatNumber } from '@/lib/utils'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis, YAxis,
} from 'recharts'

export function UserGrowthChart() {
  return (
    <Card padding="none">
      <div className="p-6 pb-2">
        <CardHeader className="mb-0">
          <CardTitle>User Growth</CardTitle>
        </CardHeader>
        <p className="text-sm text-slate-500 dark:text-slate-400 -mt-2">Active users, net growth, and churn</p>
      </div>
      <div className="p-6 pt-2">
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={userGrowthChartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => formatNumber(v, true)} width={48} />
            <Tooltip formatter={(v: unknown) => formatNumber(v as number)} />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} iconType="circle" iconSize={8} />
            <Line type="monotone" dataKey="users" stroke="#8b5cf6" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="net" stroke="#06b6d4" strokeWidth={2} dot={false} strokeDasharray="4 2" />
            <Line type="monotone" dataKey="churn" stroke="#f43f5e" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

export type TrendDirection = 'up' | 'down' | 'neutral'

export interface KpiMetric {
  id: string
  label: string
  value: string
  rawValue: number
  change: number
  changeLabel: string
  trend: TrendDirection
}

export const metrics: KpiMetric[] = [
  {
    id: 'revenue',
    label: 'Monthly Revenue',
    value: '$128,420',
    rawValue: 128420,
    change: 12.5,
    changeLabel: 'vs last month',
    trend: 'up',
  },
  {
    id: 'users',
    label: 'Active Users',
    value: '24,891',
    rawValue: 24891,
    change: 8.2,
    changeLabel: 'vs last month',
    trend: 'up',
  },
  {
    id: 'conversion',
    label: 'Conversion Rate',
    value: '3.8%',
    rawValue: 3.8,
    change: 0.6,
    changeLabel: 'vs last month',
    trend: 'up',
  },
  {
    id: 'churn',
    label: 'Churn Rate',
    value: '2.4%',
    rawValue: 2.4,
    change: -0.3,
    changeLabel: 'vs last month',
    trend: 'down',
  },
  {
    id: 'api-usage',
    label: 'API Usage',
    value: '84.2%',
    rawValue: 84.2,
    change: 4.1,
    changeLabel: 'of monthly quota',
    trend: 'up',
  },
  {
    id: 'customers',
    label: 'New Customers',
    value: '642',
    rawValue: 642,
    change: 18.4,
    changeLabel: 'this month',
    trend: 'up',
  },
]

export const planUsage = [
  { feature: 'API Calls', used: 84200, limit: 100000, unit: 'calls' },
  { feature: 'Data Storage', used: 6.8, limit: 10, unit: 'GB' },
  { feature: 'Team Members', used: 5, limit: 10, unit: 'members' },
  { feature: 'Dashboards', used: 12, limit: 20, unit: 'dashboards' },
  { feature: 'Data Sources', used: 4, limit: 5, unit: 'sources' },
]

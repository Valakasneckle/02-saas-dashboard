export interface ChartPoint {
  month: string
  revenue: number
  expenses?: number
  profit?: number
}

export interface UserGrowthPoint {
  month: string
  users: number
  churn: number
  net: number
}

export const revenueChartData: ChartPoint[] = [
  { month: 'Jan', revenue: 72000, expenses: 41000, profit: 31000 },
  { month: 'Feb', revenue: 81000, expenses: 43000, profit: 38000 },
  { month: 'Mar', revenue: 75000, expenses: 39000, profit: 36000 },
  { month: 'Apr', revenue: 89000, expenses: 47000, profit: 42000 },
  { month: 'May', revenue: 95000, expenses: 52000, profit: 43000 },
  { month: 'Jun', revenue: 102000, expenses: 55000, profit: 47000 },
  { month: 'Jul', revenue: 98000, expenses: 53000, profit: 45000 },
  { month: 'Aug', revenue: 110000, expenses: 58000, profit: 52000 },
  { month: 'Sep', revenue: 115000, expenses: 61000, profit: 54000 },
  { month: 'Oct', revenue: 108000, expenses: 57000, profit: 51000 },
  { month: 'Nov', revenue: 122000, expenses: 63000, profit: 59000 },
  { month: 'Dec', revenue: 128420, expenses: 66000, profit: 62420 },
]

export const userGrowthChartData: UserGrowthPoint[] = [
  { month: 'Jan', users: 14200, churn: 420, net: 13780 },
  { month: 'Feb', users: 15100, churn: 380, net: 14720 },
  { month: 'Mar', users: 15800, churn: 410, net: 15390 },
  { month: 'Apr', users: 17200, churn: 390, net: 16810 },
  { month: 'May', users: 18900, churn: 460, net: 18440 },
  { month: 'Jun', users: 20100, churn: 430, net: 19670 },
  { month: 'Jul', users: 20800, churn: 500, net: 20300 },
  { month: 'Aug', users: 21900, churn: 470, net: 21430 },
  { month: 'Sep', users: 22800, churn: 490, net: 22310 },
  { month: 'Oct', users: 23500, churn: 510, net: 22990 },
  { month: 'Nov', users: 24100, churn: 480, net: 23620 },
  { month: 'Dec', users: 24891, churn: 520, net: 24371 },
]

export const trafficSources = [
  { source: 'Organic Search', visitors: 9840, percentage: 38.2, change: 5.4 },
  { source: 'Direct', visitors: 6120, percentage: 23.8, change: -1.2 },
  { source: 'Referral', visitors: 4210, percentage: 16.4, change: 12.1 },
  { source: 'Social Media', visitors: 3180, percentage: 12.4, change: 8.7 },
  { source: 'Email', visitors: 1940, percentage: 7.5, change: 3.2 },
  { source: 'Paid Ads', visitors: 430, percentage: 1.7, change: -4.5 },
]

export const conversionFunnel = [
  { name: 'Visitors', value: 25721, percentage: 100 },
  { name: 'Signups', value: 4892, percentage: 19.0 },
  { name: 'Activated', value: 2441, percentage: 9.5 },
  { name: 'Trial Started', value: 1284, percentage: 5.0 },
  { name: 'Converted', value: 642, percentage: 2.5 },
]

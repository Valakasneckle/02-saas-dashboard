export type TrendDirection = 'up' | 'down' | 'neutral'

export interface KpiMetric {
  id: string
  label: string
  value: string
  rawValue: number
  change: number
  changeLabel: string
  trend: TrendDirection
  icon: string
  prefix?: string
  suffix?: string
}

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

export interface ActivityEvent {
  id: string
  user: string
  userEmail: string
  userAvatar?: string
  action: string
  target: string
  status: 'success' | 'warning' | 'error' | 'info'
  timestamp: string
  ip?: string
}

export interface TeamMember {
  id: string
  name: string
  email: string
  role: 'Owner' | 'Admin' | 'Editor' | 'Viewer'
  avatar?: string
  status: 'active' | 'invited' | 'inactive'
  joinedAt: string
  lastSeen: string
}

export interface Invoice {
  id: string
  invoiceNumber: string
  amount: number
  status: 'paid' | 'pending' | 'failed' | 'refunded'
  date: string
  dueDate: string
  plan: string
  downloadUrl?: string
}

export interface PlanUsage {
  feature: string
  used: number
  limit: number
  unit: string
}

export interface BillingPlan {
  id: string
  name: string
  price: number
  interval: 'monthly' | 'yearly'
  features: string[]
  current: boolean
  popular?: boolean
}

export interface NavItem {
  label: string
  href: string
  icon: string
  badge?: number
  children?: NavItem[]
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  timestamp: string
  actionLabel?: string
  actionHref?: string
}

export interface TrafficSource {
  source: string
  visitors: number
  percentage: number
  change: number
}

export interface ConversionStep {
  name: string
  value: number
  percentage: number
}

export interface TopPage {
  page: string
  views: number
  uniqueVisitors: number
  bounceRate: number
  avgDuration: string
  sparkline: number[]
}

export interface PricingTier {
  name: string
  price: number
  description: string
  features: string[]
  cta: string
  popular?: boolean
  badge?: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  avatar: string
  quote: string
  rating: number
}

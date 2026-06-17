import type {
  ActivityEvent,
  ChartPoint,
  ConversionStep,
  Invoice,
  KpiMetric,
  Notification,
  PlanUsage,
  TeamMember,
  TopPage,
  TrafficSource,
  UserGrowthPoint,
} from '@/types'
import {
  mockActivity,
  mockConversionFunnel,
  mockInvoices,
  mockKpis,
  mockNotifications,
  mockPlanUsage,
  mockRevenueData,
  mockTeam,
  mockTopPages,
  mockTrafficSources,
  mockUserGrowthData,
} from './data'

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function randomLatency(min = 300, max = 800): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export async function fetchKpis(): Promise<KpiMetric[]> {
  await delay(randomLatency(400, 700))
  return mockKpis
}

export async function fetchRevenueData(): Promise<ChartPoint[]> {
  await delay(randomLatency(500, 800))
  return mockRevenueData
}

export async function fetchUserGrowthData(): Promise<UserGrowthPoint[]> {
  await delay(randomLatency(400, 700))
  return mockUserGrowthData
}

export async function fetchActivity(limit = 8): Promise<ActivityEvent[]> {
  await delay(randomLatency(300, 600))
  return mockActivity.slice(0, limit)
}

export async function fetchTeam(): Promise<TeamMember[]> {
  await delay(randomLatency(300, 500))
  return mockTeam
}

export async function fetchInvoices(): Promise<Invoice[]> {
  await delay(randomLatency(400, 600))
  return mockInvoices
}

export async function fetchPlanUsage(): Promise<PlanUsage[]> {
  await delay(randomLatency(200, 400))
  return mockPlanUsage
}

export async function fetchNotifications(): Promise<Notification[]> {
  await delay(randomLatency(200, 400))
  return mockNotifications
}

export async function fetchTrafficSources(): Promise<TrafficSource[]> {
  await delay(randomLatency(400, 600))
  return mockTrafficSources
}

export async function fetchConversionFunnel(): Promise<ConversionStep[]> {
  await delay(randomLatency(300, 500))
  return mockConversionFunnel
}

export async function fetchTopPages(): Promise<TopPage[]> {
  await delay(randomLatency(400, 600))
  return mockTopPages
}

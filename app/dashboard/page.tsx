'use client'

import { ActivityTable } from '@/components/dashboard/ActivityTable'
import { RecentCustomers } from '@/components/dashboard/RecentCustomers'
import { RevenueChart } from '@/components/dashboard/RevenueChart'
import { StatCard } from '@/components/dashboard/StatCard'
import { TeamMembers } from '@/components/dashboard/TeamMembers'
import { UsageCard } from '@/components/dashboard/UsageCard'
import { UserGrowthChart } from '@/components/dashboard/UserGrowthChart'
import { metrics } from '@/data/metrics'
import { FadeIn, StaggerGrid, StaggerItem } from '@/lib/motion'

export default function DashboardPage() {
  return (
    <FadeIn className="space-y-6">
      <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {metrics.map((metric) => (
          <StaggerItem key={metric.id}>
            <StatCard metric={metric} />
          </StaggerItem>
        ))}
      </StaggerGrid>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2"><RevenueChart /></div>
        <div><UsageCard /></div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2"><UserGrowthChart /></div>
        <div><TeamMembers /></div>
      </div>

      <ActivityTable />
      <RecentCustomers />
    </FadeIn>
  )
}

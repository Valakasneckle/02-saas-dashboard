'use client'

import { StatCard } from '@/components/ui/StatCard'
import { useKpis } from '@/lib/hooks/useKpis'

export function KpiGrid() {
  const { data: kpis, isLoading } = useKpis()

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {isLoading
        ? Array.from({ length: 4 }).map((_, i) => (
          <StatCard key={i} metric={{} as never} loading />
        ))
        : kpis?.map((metric) => (
          <StatCard key={metric.id} metric={metric} />
        ))}
    </div>
  )
}

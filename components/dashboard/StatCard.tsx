'use client'

import { Card } from '@/components/ui/Card'
import type { KpiMetric } from '@/data/metrics'
import { cn, getChangeBgColor } from '@/lib/utils'
import { motion } from 'framer-motion'
import { Minus, TrendingDown, TrendingUp } from 'lucide-react'

interface StatCardProps {
  metric: KpiMetric
}

export function StatCard({ metric }: StatCardProps) {
  const isPositive = metric.change > 0
  const isNeutral = metric.change === 0
  const isInverseGood = metric.id === 'churn'
  const TrendIcon = isNeutral ? Minus : isPositive ? TrendingUp : TrendingDown
  const changeBg = getChangeBgColor(metric.change, isInverseGood)

  return (
    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
      <Card className="hover:shadow-card-hover transition-shadow duration-200">
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">{metric.label}</p>
        <p className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums mb-3">
          {metric.value}
        </p>
        <div className="flex items-center gap-2">
          <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium', changeBg)}>
            <TrendIcon className="w-3 h-3" />
            {Math.abs(metric.change)}%
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">{metric.changeLabel}</span>
        </div>
      </Card>
    </motion.div>
  )
}

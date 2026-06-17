'use client'

import { Badge } from '@/components/ui/Badge'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { SkeletonTable } from '@/components/ui/Skeleton'
import { UserAvatar } from '@/components/ui/UserAvatar'
import { useActivity } from '@/lib/hooks/useActivity'
import type { ActivityEvent } from '@/types'
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react'

const statusConfig = {
  success: {
    icon: CheckCircle2,
    badge: 'success' as const,
    label: 'Success',
    iconClass: 'text-emerald-500',
  },
  warning: {
    icon: AlertTriangle,
    badge: 'warning' as const,
    label: 'Warning',
    iconClass: 'text-amber-500',
  },
  error: {
    icon: XCircle,
    badge: 'error' as const,
    label: 'Failed',
    iconClass: 'text-red-500',
  },
  info: {
    icon: Info,
    badge: 'info' as const,
    label: 'Info',
    iconClass: 'text-blue-500',
  },
}

function ActivityRow({ event }: { event: ActivityEvent }) {
  const config = statusConfig[event.status]
  const Icon = config.icon

  return (
    <tr className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
      <td className="py-3 pl-1 pr-4">
        <UserAvatar name={event.user} subtitle={event.userEmail} showName size="sm" />
      </td>
      <td className="py-3 px-4 hidden md:table-cell">
        <p className="text-sm text-slate-700 dark:text-slate-300">{event.action}</p>
        <p className="text-xs text-slate-400 dark:text-slate-500 truncate max-w-[200px]">
          {event.target}
        </p>
      </td>
      <td className="py-3 px-4">
        <Badge variant={config.badge} dot size="sm">
          {config.label}
        </Badge>
      </td>
      <td className="py-3 pl-4 pr-1 text-right">
        <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap">
          {event.timestamp}
        </span>
      </td>
    </tr>
  )
}

export function RecentActivity() {
  const { data: activity, isLoading } = useActivity(8)

  return (
    <Card padding="none">
      <div className="p-6 pb-0">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <span className="text-xs text-slate-400 dark:text-slate-500">Last 24 hours</span>
        </CardHeader>
      </div>

      <div className="overflow-x-auto px-6 pb-4">
        {isLoading ? (
          <div className="pt-4">
            <SkeletonTable rows={6} />
          </div>
        ) : !activity?.length ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <CheckCircle2 className="w-10 h-10 text-slate-300 dark:text-slate-600 mb-3" />
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">No recent activity</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Activity will appear here as it happens.</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <th className="text-left text-xs font-medium text-slate-400 dark:text-slate-500 py-2 pl-1 pr-4">
                  User
                </th>
                <th className="text-left text-xs font-medium text-slate-400 dark:text-slate-500 py-2 px-4 hidden md:table-cell">
                  Action
                </th>
                <th className="text-left text-xs font-medium text-slate-400 dark:text-slate-500 py-2 px-4">
                  Status
                </th>
                <th className="text-right text-xs font-medium text-slate-400 dark:text-slate-500 py-2 pl-4 pr-1">
                  Time
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
              {activity.map((event) => (
                <ActivityRow key={event.id} event={event} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Card>
  )
}

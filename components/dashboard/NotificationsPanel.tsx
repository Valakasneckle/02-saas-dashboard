'use client'

import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useNotifications } from '@/lib/hooks/useActivity'
import { useAppStore } from '@/lib/store/useAppStore'
import { cn } from '@/lib/utils'
import type { Notification } from '@/types'
import { Bell, CheckCheck, X } from 'lucide-react'

const typeConfig = {
  success: { badge: 'success' as const, dot: 'bg-emerald-500' },
  warning: { badge: 'warning' as const, dot: 'bg-amber-500' },
  error: { badge: 'error' as const, dot: 'bg-red-500' },
  info: { badge: 'info' as const, dot: 'bg-blue-500' },
}

function NotificationItem({ notif }: { notif: Notification }) {
  const config = typeConfig[notif.type]
  return (
    <div
      className={cn(
        'p-4 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors',
        !notif.read && 'bg-blue-50/30 dark:bg-blue-900/10'
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn('w-2 h-2 rounded-full mt-2 shrink-0', config.dot)} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className={cn('text-sm font-medium leading-tight', notif.read ? 'text-slate-600 dark:text-slate-400' : 'text-slate-900 dark:text-slate-100')}>
              {notif.title}
            </p>
            {!notif.read && <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1" />}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-2">
            {notif.message}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-400 dark:text-slate-500">{notif.timestamp}</span>
            {notif.actionLabel && (
              <a
                href={notif.actionHref ?? '#'}
                className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                {notif.actionLabel} →
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function NotificationsPanel() {
  const { notificationsPanelOpen, setNotificationsPanelOpen, markNotificationsRead, unreadNotifications } = useAppStore()
  const { data: notifications } = useNotifications()

  if (!notificationsPanelOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        onClick={() => setNotificationsPanelOpen(false)}
      />
      {/* Panel */}
      <div className="fixed top-16 right-4 z-50 w-[380px] max-h-[calc(100vh-80px)] flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl animate-slide-in-right overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Notifications
            </span>
            {unreadNotifications > 0 && (
              <Badge variant="info" size="sm">{unreadNotifications} new</Badge>
            )}
          </div>
          <div className="flex items-center gap-1">
            {unreadNotifications > 0 && (
              <button
                onClick={markNotificationsRead}
                className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:underline px-2 py-1"
              >
                <CheckCheck className="w-3 h-3" />
                Mark all read
              </button>
            )}
            <button
              onClick={() => setNotificationsPanelOpen(false)}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* List */}
        <div className="overflow-y-auto flex-1">
          {!notifications?.length ? (
            <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
              <Bell className="w-10 h-10 text-slate-300 dark:text-slate-600 mb-3" />
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                You're all caught up
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                No new notifications right now.
              </p>
            </div>
          ) : (
            notifications.map((notif) => (
              <NotificationItem key={notif.id} notif={notif} />
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800 shrink-0">
          <Button variant="ghost" size="sm" fullWidth>
            View all notifications
          </Button>
        </div>
      </div>
    </>
  )
}

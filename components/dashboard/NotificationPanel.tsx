'use client'

import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { notifications as initialNotifications } from '@/data/notifications'
import { cn } from '@/lib/utils'
import { Bell, CheckCheck, X } from 'lucide-react'
import { useState } from 'react'

export function NotificationPanel() {
  const [open, setOpen] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const unread = notifications.filter((n) => !n.read).length

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="relative w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        aria-label="Notifications"
      >
        <Bell size={18} />
        {unread > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-slate-900" />
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="fixed top-16 right-4 z-50 w-[380px] max-h-[calc(100vh-80px)] flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-slate-600" />
                <span className="text-sm font-semibold">Notifications</span>
                {unread > 0 && <Badge variant="info" size="sm">{unread} new</Badge>}
              </div>
              <div className="flex items-center gap-1">
                {unread > 0 && (
                  <button onClick={markAllRead} className="flex items-center gap-1 text-xs text-blue-600 hover:underline px-2 py-1">
                    <CheckCheck className="w-3 h-3" /> Mark all read
                  </button>
                )}
                <button onClick={() => setOpen(false)} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto flex-1">
              {notifications.map((n) => (
                <div key={n.id} className={cn('p-4 border-b border-slate-100 dark:border-slate-800', !n.read && 'bg-blue-50/30 dark:bg-blue-900/10')}>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 mb-1">{n.title}</p>
                  <p className="text-xs text-slate-500 leading-relaxed mb-2">{n.message}</p>
                  <span className="text-[11px] text-slate-400">{n.timestamp}</span>
                </div>
              ))}
            </div>
            <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800">
              <Button variant="ghost" size="sm" fullWidth>View all notifications</Button>
            </div>
          </div>
        </>
      )}
    </>
  )
}

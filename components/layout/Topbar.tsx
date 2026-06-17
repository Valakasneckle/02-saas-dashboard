'use client'

import { NotificationPanel } from '@/components/dashboard/NotificationPanel'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { UserAvatar } from '@/components/ui/UserAvatar'
import { useAppStore } from '@/lib/store/useAppStore'
import { Menu, Search } from 'lucide-react'
import { usePathname } from 'next/navigation'

const pageLabels: Record<string, { title: string; description: string }> = {
  '/dashboard': { title: 'Dashboard', description: 'Welcome back, Alex' },
  '/analytics': { title: 'Analytics', description: 'Detailed metrics and trends' },
  '/billing': { title: 'Billing', description: 'Manage your subscription' },
  '/settings': { title: 'Settings', description: 'Account and workspace settings' },
}

export function Topbar() {
  const pathname = usePathname()
  const { toggleSidebar } = useAppStore()

  const page = pageLabels[pathname] ?? { title: 'MetricPilot', description: '' }

  return (
    <header className="h-16 flex items-center justify-between px-4 lg:px-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
      {/* Left */}
      <div className="flex items-center gap-4 min-w-0">
        <button
          onClick={toggleSidebar}
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
        <div className="min-w-0">
          <h1 className="text-[15px] font-semibold text-slate-900 dark:text-white leading-tight">
            {page.title}
          </h1>
          {page.description && (
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              {page.description}
            </p>
          )}
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Search */}
        <button
          className="hidden sm:flex items-center gap-2 h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-400 dark:text-slate-500 hover:border-slate-300 dark:hover:border-slate-600 transition-colors min-w-[180px] lg:min-w-[240px]"
          aria-label="Search"
        >
          <Search size={15} className="shrink-0" />
          <span className="hidden md:inline">Search anything...</span>
          <kbd className="ml-auto hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] border border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 font-mono">
            ⌘K
          </kbd>
        </button>

        {/* Theme toggle */}
        <ThemeToggle />

        <NotificationPanel />

        {/* Avatar */}
        <button className="flex items-center gap-2 pl-1 pr-2 h-9 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <UserAvatar name="Alex Morgan" size="sm" />
          <span className="hidden md:block text-sm font-medium text-slate-700 dark:text-slate-300">
            Alex
          </span>
        </button>
      </div>
    </header>
  )
}

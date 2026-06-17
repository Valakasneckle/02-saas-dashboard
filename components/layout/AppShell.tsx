'use client'

import { useAppStore } from '@/lib/store/useAppStore'
import { cn } from '@/lib/utils'
import { MobileNav } from './MobileNav'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export function AppShell({ children }: { children: React.ReactNode }) {
  const { sidebarOpen, sidebarCollapsed } = useAppStore()

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950">
      <div
        className={cn(
          'hidden lg:flex flex-col shrink-0 h-full transition-all duration-300',
          sidebarCollapsed ? 'w-[72px]' : 'w-64'
        )}
      >
        <Sidebar />
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-30 lg:hidden flex">
          <div className="w-64 h-full flex flex-col animate-slide-in-left">
            <Sidebar />
          </div>
        </div>
      )}

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto pb-16 lg:pb-0">
          <div className="max-w-screen-2xl mx-auto p-4 sm:p-6">
            {children}
          </div>
        </main>
        <MobileNav />
      </div>
    </div>
  )
}

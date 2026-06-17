'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
  sidebarOpen: boolean
  sidebarCollapsed: boolean
  theme: 'light' | 'dark'
  notificationsPanelOpen: boolean
  unreadNotifications: number
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  toggleSidebarCollapsed: () => void
  toggleTheme: () => void
  setTheme: (theme: 'light' | 'dark') => void
  toggleNotifications: () => void
  setNotificationsPanelOpen: (open: boolean) => void
  markNotificationsRead: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      sidebarCollapsed: false,
      theme: 'light',
      notificationsPanelOpen: false,
      unreadNotifications: 3,

      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleSidebarCollapsed: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      toggleTheme: () =>
        set((state) => {
          const newTheme = state.theme === 'light' ? 'dark' : 'light'
          if (typeof document !== 'undefined') {
            document.documentElement.classList.toggle('dark', newTheme === 'dark')
          }
          return { theme: newTheme }
        }),

      setTheme: (theme) => {
        if (typeof document !== 'undefined') {
          document.documentElement.classList.toggle('dark', theme === 'dark')
        }
        set({ theme })
      },

      toggleNotifications: () =>
        set((state) => ({ notificationsPanelOpen: !state.notificationsPanelOpen })),
      setNotificationsPanelOpen: (open) => set({ notificationsPanelOpen: open }),
      markNotificationsRead: () => set({ unreadNotifications: 0 }),
    }),
    {
      name: 'metricpilot-app-store',
      partialize: (state) => ({ theme: state.theme, sidebarCollapsed: state.sidebarCollapsed }),
    }
  )
)

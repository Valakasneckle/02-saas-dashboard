'use client'

import { useAppStore } from '@/lib/store/useAppStore'
import { cn } from '@/lib/utils'
import { Moon, Sun } from 'lucide-react'

interface ThemeToggleProps {
  className?: string
  size?: 'sm' | 'md'
}

export function ThemeToggle({ className, size = 'md' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useAppStore()

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      className={cn(
        'relative inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-150',
        size === 'sm' ? 'w-8 h-8' : 'w-9 h-9',
        className
      )}
    >
      <Sun
        className={cn(
          'absolute transition-all duration-200',
          size === 'sm' ? 'w-4 h-4' : 'w-4.5 h-4.5',
          theme === 'dark' ? 'opacity-0 scale-50 rotate-90' : 'opacity-100 scale-100 rotate-0'
        )}
        size={size === 'sm' ? 16 : 18}
      />
      <Moon
        className={cn(
          'absolute transition-all duration-200',
          theme === 'light' ? 'opacity-0 scale-50 -rotate-90' : 'opacity-100 scale-100 rotate-0'
        )}
        size={size === 'sm' ? 16 : 18}
      />
    </button>
  )
}

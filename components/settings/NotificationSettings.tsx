'use client'

import { Card } from '@/components/ui/Card';
import { useState } from 'react';

function Toggle({ label, description, enabled, onToggle }: {
  label: string; description: string; enabled: boolean; onToggle: () => void
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-4 border-b border-slate-100 dark:border-slate-800 last:border-0">
      <div>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{label}</p>
        <p className="text-xs text-slate-500 mt-0.5">{description}</p>
      </div>
      <button
        role="switch"
        aria-checked={enabled}
        onClick={onToggle}
        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${enabled ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'}`}
      >
        <span className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${enabled ? 'translate-x-4' : 'translate-x-0'}`} />
      </button>
    </div>
  )
}

export function NotificationSettings() {
  const [settings, setSettings] = useState({
    weekly_digest: true,
    payment_alerts: true,
    api_warnings: true,
    team_activity: false,
    product_updates: true,
    security_alerts: true,
  })

  const items = [
    { key: 'weekly_digest' as const, label: 'Weekly digest', description: 'Get a weekly summary of your key metrics.' },
    { key: 'payment_alerts' as const, label: 'Payment alerts', description: 'Alerts for payments, failures, and refunds.' },
    { key: 'api_warnings' as const, label: 'API usage warnings', description: 'Notified at 80% and 95% of API quota.' },
    { key: 'team_activity' as const, label: 'Team activity', description: 'When team members perform key actions.' },
    { key: 'product_updates' as const, label: 'Product updates', description: 'New features and improvements.' },
    { key: 'security_alerts' as const, label: 'Security alerts', description: 'Important security events.' },
  ]

  return (
    <Card>
      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-1">Notifications</h2>
      <p className="text-sm text-slate-500 mb-4">Choose which events you want to be notified about.</p>
      <div>
        {items.map((item) => (
          <Toggle
            key={item.key}
            label={item.label}
            description={item.description}
            enabled={settings[item.key]}
            onToggle={() => setSettings((s) => ({ ...s, [item.key]: !s[item.key] }))}
          />
        ))}
      </div>
    </Card>
  )
}

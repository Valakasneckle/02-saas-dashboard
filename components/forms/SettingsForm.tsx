'use client'

import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { UserAvatar } from '@/components/ui/UserAvatar'
import { AlertTriangle, Camera } from 'lucide-react'
import { useState } from 'react'

function Toggle({
  label,
  description,
  enabled,
  onToggle,
}: {
  label: string
  description: string
  enabled: boolean
  onToggle: () => void
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-4 border-b border-slate-100 dark:border-slate-800 last:border-0">
      <div>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{label}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{description}</p>
      </div>
      <button
        role="switch"
        aria-checked={enabled}
        onClick={onToggle}
        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${enabled ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'
          }`}
      >
        <span
          className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-sm ring-0 transition-transform duration-200 ${enabled ? 'translate-x-4' : 'translate-x-0'
            }`}
        />
      </button>
    </div>
  )
}

export function ProfileForm() {
  const [name, setName] = useState('Alex Morgan')
  const [email, setEmail] = useState('alex@metricpilot.io')
  const [company, setCompany] = useState('MetricPilot Inc.')
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await new Promise((r) => setTimeout(r, 1000))
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <Card>
      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-5">
        Profile
      </h2>
      <form onSubmit={handleSave} className="space-y-5">
        {/* Avatar */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <UserAvatar name={name} size="xl" />
            <button
              type="button"
              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 shadow-sm"
            >
              <Camera className="w-3 h-3" />
            </button>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{name}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              JPG, PNG or GIF · Max 2MB
            </p>
            <Button type="button" variant="outline" size="xs" className="mt-2">
              Change photo
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
          <Input label="Job title" placeholder="e.g. Head of Product" />
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
          {saved && (
            <span className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
              ✓ Profile saved successfully
            </span>
          )}
          {!saved && <span />}
          <Button type="submit" loading={saving}>
            Save changes
          </Button>
        </div>
      </form>
    </Card>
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

  function toggle(key: keyof typeof settings) {
    setSettings((s) => ({ ...s, [key]: !s[key] }))
  }

  const items = [
    {
      key: 'weekly_digest' as const,
      label: 'Weekly digest',
      description: 'Get a weekly summary of your key metrics and performance.',
    },
    {
      key: 'payment_alerts' as const,
      label: 'Payment alerts',
      description: 'Receive alerts for successful payments, failures, and refunds.',
    },
    {
      key: 'api_warnings' as const,
      label: 'API usage warnings',
      description: 'Get notified when you reach 80% or 95% of your API quota.',
    },
    {
      key: 'team_activity' as const,
      label: 'Team activity',
      description: 'Notifications when team members perform key actions.',
    },
    {
      key: 'product_updates' as const,
      label: 'Product updates',
      description: 'Stay informed about new features and improvements.',
    },
    {
      key: 'security_alerts' as const,
      label: 'Security alerts',
      description: 'Important security events like new device logins.',
    },
  ]

  return (
    <Card>
      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-1">
        Notifications
      </h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
        Choose which events you want to be notified about.
      </p>
      <div>
        {items.map((item) => (
          <Toggle
            key={item.key}
            label={item.label}
            description={item.description}
            enabled={settings[item.key]}
            onToggle={() => toggle(item.key)}
          />
        ))}
      </div>
    </Card>
  )
}

export function SecuritySettings() {
  return (
    <Card>
      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-5">
        Password & Security
      </h2>
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <Input label="Current password" type="password" placeholder="••••••••" />
        <Input label="New password" type="password" placeholder="••••••••" hint="Minimum 8 characters" />
        <Input label="Confirm new password" type="password" placeholder="••••••••" />
        <div className="pt-1">
          <Button type="submit">Update password</Button>
        </div>
      </form>
    </Card>
  )
}

export function DangerZone() {
  const [confirmText, setConfirmText] = useState('')
  const isConfirmed = confirmText === 'DELETE'

  return (
    <Card className="border-red-200 dark:border-red-900/50">
      <div className="flex items-start gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-4.5 h-4.5 text-red-500" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">Danger Zone</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            These actions are irreversible. Please proceed with caution.
          </p>
        </div>
      </div>

      <div className="border border-red-100 dark:border-red-900/30 rounded-xl p-4 space-y-4">
        <div>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Delete account</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 mb-3">
            Permanently delete your account and all associated data. This action cannot be undone.
          </p>
          <Input
            placeholder="Type DELETE to confirm"
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value.toUpperCase())}
            inputSize="sm"
          />
        </div>
        <Button
          variant="destructive"
          size="sm"
          disabled={!isConfirmed}
        >
          Delete my account
        </Button>
      </div>
    </Card>
  )
}

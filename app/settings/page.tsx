'use client'

import { NotificationSettings } from '@/components/settings/NotificationSettings'
import { ProfileSettings } from '@/components/settings/ProfileSettings'
import { TeamSettings } from '@/components/settings/TeamSettings'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { FadeIn } from '@/lib/motion'
import { AlertTriangle } from 'lucide-react'

export default function SettingsPage() {
  return (
    <FadeIn className="max-w-3xl space-y-6">
      <ProfileSettings />
      <Card>
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-5">Password & Security</h2>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <Input label="Current password" type="password" placeholder="••••••••" />
          <Input label="New password" type="password" placeholder="••••••••" hint="Minimum 8 characters" />
          <Input label="Confirm new password" type="password" placeholder="••••••••" />
          <Button type="submit">Update password</Button>
        </form>
      </Card>
      <NotificationSettings />
      <TeamSettings />
      <Card className="border-red-200 dark:border-red-900/50">
        <div className="flex items-start gap-3 mb-5">
          <div className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-4.5 h-4.5 text-red-500" />
          </div>
          <div>
            <h2 className="text-base font-semibold">Danger Zone</h2>
            <p className="text-sm text-slate-500 mt-0.5">These actions are irreversible.</p>
          </div>
        </div>
        <div className="border border-red-100 dark:border-red-900/30 rounded-xl p-4 space-y-4">
          <p className="text-sm font-medium">Delete account</p>
          <Input placeholder="Type DELETE to confirm" inputSize="sm" />
          <Button variant="destructive" size="sm" disabled>Delete my account</Button>
        </div>
      </Card>
    </FadeIn>
  )
}

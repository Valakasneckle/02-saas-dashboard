'use client'

import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { getInitials } from '@/lib/utils'
import { Camera } from 'lucide-react'
import { useState } from 'react'

export function ProfileSettings() {
  const [name, setName] = useState('Alex Morgan')
  const [email, setEmail] = useState('alex@metricpilot.io')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await new Promise((r) => setTimeout(r, 800))
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <Card>
      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-5">Profile</h2>
      <form onSubmit={handleSave} className="space-y-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-500 flex items-center justify-center text-white text-lg font-semibold">
            {getInitials(name)}
          </div>
          <div>
            <p className="text-sm font-medium">{name}</p>
            <p className="text-xs text-slate-400">JPG, PNG or GIF · Max 2MB</p>
            <Button type="button" variant="outline" size="xs" className="mt-2">
              <Camera className="w-3 h-3" /> Change photo
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Company" defaultValue="MetricPilot Inc." />
          <Input label="Job title" placeholder="e.g. Head of Product" />
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
          {saved && <span className="text-sm text-emerald-600 font-medium">Profile saved successfully</span>}
          {!saved && <span />}
          <Button type="submit" loading={saving}>Save changes</Button>
        </div>
      </form>
    </Card>
  )
}

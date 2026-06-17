'use client'

import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { team, type TeamMember } from '@/data/team'
import { getInitials } from '@/lib/utils'
import { useState } from 'react'

export function TeamSettings() {
  const [inviteEmail, setInviteEmail] = useState('')

  return (
    <Card>
      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-1">Team</h2>
      <p className="text-sm text-slate-500 mb-5">Manage team members and invitations.</p>
      <div className="flex gap-2 mb-6">
        <Input
          placeholder="colleague@company.com"
          value={inviteEmail}
          onChange={(e) => setInviteEmail(e.target.value)}
          className="flex-1"
        />
        <Button>Send invite</Button>
      </div>
      <div className="space-y-3">
        {team.map((member: TeamMember) => (
          <div key={member.id} className="flex items-center gap-3 py-2 border-b border-slate-50 dark:border-slate-800 last:border-0">
            <div className="w-8 h-8 rounded-full bg-violet-500 flex items-center justify-center text-white text-xs font-semibold">
              {getInitials(member.name)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{member.name}</p>
              <p className="text-xs text-slate-400 truncate">{member.email}</p>
            </div>
            <Badge variant="info" size="sm">{member.role}</Badge>
          </div>
        ))}
      </div>
    </Card>
  )
}

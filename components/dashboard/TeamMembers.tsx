import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { team, type TeamMember } from '@/data/team'
import { getInitials } from '@/lib/utils'
import { UserPlus } from 'lucide-react'

const roleBadge: Record<TeamMember['role'], 'purple' | 'error' | 'info' | 'default'> = {
  Owner: 'purple', Admin: 'error', Editor: 'info', Viewer: 'default',
}

const statusBadge: Record<TeamMember['status'], 'success' | 'warning' | 'default'> = {
  active: 'success', invited: 'warning', inactive: 'default',
}

export function TeamMembers() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Members</CardTitle>
        <Button size="sm" variant="outline"><UserPlus className="w-3.5 h-3.5" /> Invite</Button>
      </CardHeader>
      <div className="space-y-3">
        {team.map((member) => (
          <div key={member.id} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-semibold shrink-0">
              {getInitials(member.name)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{member.name}</p>
                <Badge variant={roleBadge[member.role]} size="sm">{member.role}</Badge>
              </div>
              <p className="text-xs text-slate-400 truncate">{member.lastSeen}</p>
            </div>
            <Badge variant={statusBadge[member.status]} dot size="sm">{member.status}</Badge>
          </div>
        ))}
      </div>
    </Card>
  )
}

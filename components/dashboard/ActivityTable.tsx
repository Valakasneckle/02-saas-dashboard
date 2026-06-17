import { Badge } from '@/components/ui/Badge'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { Table, type TableColumn } from '@/components/ui/Table'
import { activity, type ActivityEvent } from '@/data/activity'

const statusConfig = {
  success: { badge: 'success' as const, label: 'Success' },
  warning: { badge: 'warning' as const, label: 'Warning' },
  error: { badge: 'error' as const, label: 'Failed' },
  info: { badge: 'info' as const, label: 'Info' },
}

const columns: TableColumn<ActivityEvent>[] = [
  {
    key: 'user',
    label: 'User',
    render: (_, row) => (
      <div>
        <p className="font-medium text-slate-800 dark:text-slate-200">{row.user}</p>
        <p className="text-xs text-slate-400">{row.userEmail}</p>
      </div>
    ),
  },
  {
    key: 'action',
    label: 'Action',
    render: (_, row) => (
      <div>
        <p className="text-sm">{row.action}</p>
        <p className="text-xs text-slate-400 truncate max-w-[200px]">{row.target}</p>
      </div>
    ),
  },
  {
    key: 'status',
    label: 'Status',
    render: (v) => {
      const cfg = statusConfig[v as ActivityEvent['status']]
      return <Badge variant={cfg.badge} dot size="sm">{cfg.label}</Badge>
    },
  },
  {
    key: 'timestamp',
    label: 'Time',
    align: 'right',
    render: (v) => <span className="text-xs text-slate-400 whitespace-nowrap">{String(v)}</span>,
  },
]

export function ActivityTable() {
  return (
    <Card padding="none">
      <div className="p-6 pb-0">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <span className="text-xs text-slate-400">Last 24 hours</span>
        </CardHeader>
      </div>
      <div className="px-6 pb-4">
        <Table columns={columns} data={activity} emptyMessage="No recent activity" />
      </div>
    </Card>
  )
}

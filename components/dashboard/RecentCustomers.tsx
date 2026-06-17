import { Badge } from '@/components/ui/Badge'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { Table, type TableColumn } from '@/components/ui/Table'
import { customers, type Customer } from '@/data/customers'
import { formatCurrency } from '@/lib/utils'

const statusVariant: Record<Customer['status'], 'success' | 'warning' | 'default'> = {
  active: 'success', trial: 'warning', churned: 'default',
}

const columns: TableColumn<Customer>[] = [
  {
    key: 'name',
    label: 'Customer',
    render: (_, row) => (
      <div>
        <p className="font-medium text-slate-800 dark:text-slate-200">{row.name}</p>
        <p className="text-xs text-slate-400">{row.company}</p>
      </div>
    ),
  },
  { key: 'plan', label: 'Plan' },
  {
    key: 'status',
    label: 'Status',
    render: (v) => <Badge variant={statusVariant[v as Customer['status']]} dot size="sm">{String(v)}</Badge>,
  },
  {
    key: 'mrr',
    label: 'MRR',
    align: 'right',
    render: (v) => <span className="font-semibold tabular-nums">{formatCurrency(v as number)}</span>,
  },
  { key: 'joinedAt', label: 'Joined', align: 'right', render: (v) => <span className="text-xs text-slate-400">{String(v)}</span> },
]

export function RecentCustomers() {
  return (
    <Card padding="none">
      <div className="p-6 pb-0">
        <CardHeader>
          <CardTitle>Recent Customers</CardTitle>
          <span className="text-xs text-slate-400">Latest signups & upgrades</span>
        </CardHeader>
      </div>
      <div className="px-6 pb-4">
        <Table columns={columns} data={customers} />
      </div>
    </Card>
  )
}

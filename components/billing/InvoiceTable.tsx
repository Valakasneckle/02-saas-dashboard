import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { Table, type TableColumn } from '@/components/ui/Table'
import { invoices, type Invoice } from '@/data/invoices'
import { formatCurrency } from '@/lib/utils'
import { Download } from 'lucide-react'

const statusBadge: Record<Invoice['status'], { variant: 'success' | 'warning' | 'error' | 'default'; label: string }> = {
  paid: { variant: 'success', label: 'Paid' },
  pending: { variant: 'warning', label: 'Pending' },
  failed: { variant: 'error', label: 'Failed' },
  refunded: { variant: 'default', label: 'Refunded' },
}

const columns: TableColumn<Invoice>[] = [
  { key: 'invoiceNumber', label: 'Invoice', render: (v) => <span className="font-mono text-xs">{String(v)}</span> },
  { key: 'date', label: 'Date' },
  { key: 'plan', label: 'Plan' },
  { key: 'amount', label: 'Amount', align: 'right', render: (v) => <span className="font-semibold tabular-nums">{formatCurrency(v as number)}</span> },
  {
    key: 'status',
    label: 'Status',
    render: (v) => {
      const s = statusBadge[v as Invoice['status']]
      return <Badge variant={s.variant} dot size="sm">{s.label}</Badge>
    },
  },
  {
    key: 'id',
    label: '',
    align: 'right',
    render: () => (
      <button className="inline-flex items-center gap-1 text-xs text-blue-600 hover:underline">
        <Download className="w-3 h-3" /> PDF
      </button>
    ),
  },
]

export function InvoiceTable() {
  return (
    <Card padding="none">
      <div className="p-6 pb-4 border-b border-slate-100 dark:border-slate-800">
        <CardHeader>
          <div>
            <CardTitle>Invoice History</CardTitle>
            <p className="text-sm text-slate-500 mt-0.5">Download past invoices for your records</p>
          </div>
          <Button variant="outline" size="sm"><Download className="w-3.5 h-3.5" /> Export all</Button>
        </CardHeader>
      </div>
      <div className="p-6">
        <Table columns={columns} data={invoices} emptyMessage="No invoices yet" />
      </div>
    </Card>
  )
}

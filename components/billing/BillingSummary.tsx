import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ArrowUpRight, RefreshCw } from 'lucide-react'

export function BillingSummary() {
  return (
    <Card className="bg-gradient-to-r from-blue-600 to-blue-500 border-blue-500 text-white" padding="lg">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <Badge variant="outline" size="sm" className="border-blue-300 text-blue-100 mb-2">Current Plan</Badge>
          <h2 className="text-2xl font-bold text-white mb-1">Pro Plan</h2>
          <p className="text-blue-100 text-sm">$99/month · Renews January 1, 2025</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" className="border-blue-300 text-white bg-white/10 hover:bg-white/20">
            <RefreshCw className="w-3.5 h-3.5" /> Change billing cycle
          </Button>
          <Button size="sm" className="bg-white text-blue-600 hover:bg-blue-50">
            <ArrowUpRight className="w-3.5 h-3.5" /> Upgrade to Enterprise
          </Button>
        </div>
      </div>
    </Card>
  )
}

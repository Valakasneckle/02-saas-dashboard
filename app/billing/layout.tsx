import { AppShell } from '@/components/layout/AppShell'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Billing' }

export default function BillingLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>
}

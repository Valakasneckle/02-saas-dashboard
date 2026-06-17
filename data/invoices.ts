export interface Invoice {
  id: string
  invoiceNumber: string
  amount: number
  status: 'paid' | 'pending' | 'failed' | 'refunded'
  date: string
  dueDate: string
  plan: string
}

export const invoices: Invoice[] = [
  { id: 'inv-1', invoiceNumber: 'INV-2024-012', amount: 99, status: 'paid', date: 'Dec 1, 2024', dueDate: 'Dec 1, 2024', plan: 'Pro Plan' },
  { id: 'inv-2', invoiceNumber: 'INV-2024-011', amount: 99, status: 'paid', date: 'Nov 1, 2024', dueDate: 'Nov 1, 2024', plan: 'Pro Plan' },
  { id: 'inv-3', invoiceNumber: 'INV-2024-010', amount: 99, status: 'paid', date: 'Oct 1, 2024', dueDate: 'Oct 1, 2024', plan: 'Pro Plan' },
  { id: 'inv-4', invoiceNumber: 'INV-2024-009', amount: 49, status: 'paid', date: 'Sep 1, 2024', dueDate: 'Sep 1, 2024', plan: 'Starter Plan' },
  { id: 'inv-5', invoiceNumber: 'INV-2024-008', amount: 49, status: 'refunded', date: 'Aug 1, 2024', dueDate: 'Aug 1, 2024', plan: 'Starter Plan' },
  { id: 'inv-6', invoiceNumber: 'INV-2024-007', amount: 49, status: 'paid', date: 'Jul 1, 2024', dueDate: 'Jul 1, 2024', plan: 'Starter Plan' },
]

export const billingPlans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 49,
    features: ['5 team members', '5 data sources', '10 dashboards', '100K API calls'],
    current: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 99,
    features: ['10 team members', 'Unlimited data sources', '20 dashboards', '500K API calls', 'Priority support'],
    current: true,
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 299,
    features: ['Unlimited members', 'Unlimited everything', 'Custom dashboards', 'SLA guarantee', 'Dedicated CSM'],
    current: false,
  },
]

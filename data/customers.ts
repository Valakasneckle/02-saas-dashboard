export interface Customer {
  id: string
  name: string
  email: string
  company: string
  plan: 'Starter' | 'Pro' | 'Enterprise'
  status: 'active' | 'trial' | 'churned'
  mrr: number
  joinedAt: string
}

export const customers: Customer[] = [
  {
    id: 'cust-1',
    name: 'Emily Rodriguez',
    email: 'emily@cloudify.io',
    company: 'Cloudify',
    plan: 'Pro',
    status: 'active',
    mrr: 99,
    joinedAt: 'Nov 12, 2024',
  },
  {
    id: 'cust-2',
    name: 'James Park',
    email: 'james@devflow.io',
    company: 'DevFlow Inc.',
    plan: 'Enterprise',
    status: 'active',
    mrr: 299,
    joinedAt: 'Oct 28, 2024',
  },
  {
    id: 'cust-3',
    name: 'Nina Hartmann',
    email: 'nina@synapse.dev',
    company: 'Synapse Labs',
    plan: 'Pro',
    status: 'active',
    mrr: 99,
    joinedAt: 'Oct 15, 2024',
  },
  {
    id: 'cust-4',
    name: 'David Kim',
    email: 'david@financeapp.co',
    company: 'FinanceApp',
    plan: 'Starter',
    status: 'trial',
    mrr: 0,
    joinedAt: 'Dec 1, 2024',
  },
  {
    id: 'cust-5',
    name: 'Ana Rodriguez',
    email: 'ana@creativo.mx',
    company: 'Creativo Studio',
    plan: 'Starter',
    status: 'active',
    mrr: 49,
    joinedAt: 'Sep 22, 2024',
  },
  {
    id: 'cust-6',
    name: 'Tom Erikson',
    email: 'tom@nordic.se',
    company: 'Nordic SaaS',
    plan: 'Pro',
    status: 'churned',
    mrr: 0,
    joinedAt: 'Aug 3, 2024',
  },
]

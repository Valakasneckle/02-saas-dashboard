export interface ActivityEvent {
  id: string
  user: string
  userEmail: string
  action: string
  target: string
  status: 'success' | 'warning' | 'error' | 'info'
  timestamp: string
}

export const activity: ActivityEvent[] = [
  {
    id: 'act-1',
    user: 'Sarah Chen',
    userEmail: 'sarah@acme.com',
    action: 'Created new workspace',
    target: 'Acme Corp — Q4 Analytics',
    status: 'success',
    timestamp: '2 minutes ago',
  },
  {
    id: 'act-2',
    user: 'Marcus Johnson',
    userEmail: 'marcus@globex.io',
    action: 'Exported report',
    target: 'Revenue Dashboard — November',
    status: 'success',
    timestamp: '14 minutes ago',
  },
  {
    id: 'act-3',
    user: 'Priya Patel',
    userEmail: 'priya@techflow.dev',
    action: 'Payment failed',
    target: 'Pro Plan — $99/month',
    status: 'error',
    timestamp: '1 hour ago',
  },
  {
    id: 'act-4',
    user: 'Tom Erikson',
    userEmail: 'tom@nordic.se',
    action: 'Invited team member',
    target: 'anna@nordic.se',
    status: 'info',
    timestamp: '2 hours ago',
  },
  {
    id: 'act-5',
    user: 'Lisa Monroe',
    userEmail: 'lisa@startups.vc',
    action: 'Upgraded plan',
    target: 'Starter → Growth',
    status: 'success',
    timestamp: '3 hours ago',
  },
  {
    id: 'act-6',
    user: 'James Park',
    userEmail: 'james@devco.io',
    action: 'API rate limit warning',
    target: '/api/v2/events — 95% capacity',
    status: 'warning',
    timestamp: '5 hours ago',
  },
]

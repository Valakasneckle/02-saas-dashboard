export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  timestamp: string
  actionLabel?: string
  actionHref?: string
}

export const notifications: Notification[] = [
  {
    id: 'notif-1',
    title: 'Revenue milestone reached',
    message: 'Your monthly revenue crossed $100K for the first time.',
    type: 'success',
    read: false,
    timestamp: '5 minutes ago',
    actionLabel: 'View report',
    actionHref: '/analytics',
  },
  {
    id: 'notif-2',
    title: 'API rate limit warning',
    message: 'You have used 84% of your monthly API quota. Consider upgrading your plan.',
    type: 'warning',
    read: false,
    timestamp: '2 hours ago',
    actionLabel: 'Upgrade plan',
    actionHref: '/billing',
  },
  {
    id: 'notif-3',
    title: 'New team member joined',
    message: 'Sarah Chen has accepted your invitation and joined the workspace.',
    type: 'info',
    read: false,
    timestamp: '1 day ago',
  },
  {
    id: 'notif-4',
    title: 'Payment failed',
    message: 'Your payment for Pro Plan ($99) failed. Please update your payment method.',
    type: 'error',
    read: true,
    timestamp: '2 days ago',
    actionLabel: 'Update payment',
    actionHref: '/billing',
  },
  {
    id: 'notif-5',
    title: 'Weekly digest ready',
    message: 'Your week in review: +8.2% users, +12.5% revenue.',
    type: 'info',
    read: true,
    timestamp: '3 days ago',
    actionLabel: 'View digest',
    actionHref: '/analytics',
  },
]

export interface TeamMember {
  id: string
  name: string
  email: string
  role: 'Owner' | 'Admin' | 'Editor' | 'Viewer'
  status: 'active' | 'invited' | 'inactive'
  joinedAt: string
  lastSeen: string
}

export const team: TeamMember[] = [
  { id: 'user-1', name: 'Alex Morgan', email: 'alex@metricpilot.io', role: 'Owner', status: 'active', joinedAt: '2023-01-15', lastSeen: 'Online now' },
  { id: 'user-2', name: 'Sarah Chen', email: 'sarah@metricpilot.io', role: 'Admin', status: 'active', joinedAt: '2023-03-22', lastSeen: '10 min ago' },
  { id: 'user-3', name: 'Marcus Johnson', email: 'marcus@metricpilot.io', role: 'Editor', status: 'active', joinedAt: '2023-06-10', lastSeen: '2 hours ago' },
  { id: 'user-4', name: 'Priya Patel', email: 'priya@metricpilot.io', role: 'Viewer', status: 'active', joinedAt: '2023-09-01', lastSeen: 'Yesterday' },
  { id: 'user-5', name: 'Tom Erikson', email: 'tom@metricpilot.io', role: 'Editor', status: 'invited', joinedAt: '2024-01-05', lastSeen: 'Never' },
]

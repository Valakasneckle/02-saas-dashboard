import { fetchActivity, fetchNotifications } from '@/lib/mock/api'
import { useQuery } from '@tanstack/react-query'

export function useActivity(limit = 8) {
  return useQuery({
    queryKey: ['activity', limit],
    queryFn: () => fetchActivity(limit),
    staleTime: 30_000,
  })
}

export function useNotifications() {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: fetchNotifications,
    staleTime: 30_000,
  })
}

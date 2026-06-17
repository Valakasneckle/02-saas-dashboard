import { fetchKpis } from '@/lib/mock/api'
import { useQuery } from '@tanstack/react-query'

export function useKpis() {
  return useQuery({
    queryKey: ['kpis'],
    queryFn: fetchKpis,
    staleTime: 30_000,
  })
}

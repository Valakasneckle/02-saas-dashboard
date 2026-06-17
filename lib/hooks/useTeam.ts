import { fetchInvoices, fetchPlanUsage, fetchTeam } from '@/lib/mock/api'
import { useQuery } from '@tanstack/react-query'

export function useTeam() {
  return useQuery({
    queryKey: ['team'],
    queryFn: fetchTeam,
    staleTime: 60_000,
  })
}

export function useInvoices() {
  return useQuery({
    queryKey: ['invoices'],
    queryFn: fetchInvoices,
    staleTime: 120_000,
  })
}

export function usePlanUsage() {
  return useQuery({
    queryKey: ['planUsage'],
    queryFn: fetchPlanUsage,
    staleTime: 30_000,
  })
}

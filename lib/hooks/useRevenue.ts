import { fetchConversionFunnel, fetchRevenueData, fetchTopPages, fetchTrafficSources, fetchUserGrowthData } from '@/lib/mock/api'
import { useQuery } from '@tanstack/react-query'

export function useRevenue() {
  return useQuery({
    queryKey: ['revenue'],
    queryFn: fetchRevenueData,
    staleTime: 60_000,
  })
}

export function useUserGrowth() {
  return useQuery({
    queryKey: ['userGrowth'],
    queryFn: fetchUserGrowthData,
    staleTime: 60_000,
  })
}

export function useTrafficSources() {
  return useQuery({
    queryKey: ['trafficSources'],
    queryFn: fetchTrafficSources,
    staleTime: 60_000,
  })
}

export function useConversionFunnel() {
  return useQuery({
    queryKey: ['conversionFunnel'],
    queryFn: fetchConversionFunnel,
    staleTime: 60_000,
  })
}

export function useTopPages() {
  return useQuery({
    queryKey: ['topPages'],
    queryFn: fetchTopPages,
    staleTime: 60_000,
  })
}

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getServices, getServiceById, applyForService } from '@/lib/api/services';

export function useServices() {
  return useQuery({
    queryKey: ['services'],
    queryFn: getServices,
    staleTime: 5 * 60 * 1000, // cache for 5 minutes
  });
}

export function useService(id: string) {
  return useQuery({
    queryKey: ['services', id],
    queryFn: () => getServiceById(id),
    enabled: !!id,
  });
}

export function useApplyForService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: applyForService,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });
}

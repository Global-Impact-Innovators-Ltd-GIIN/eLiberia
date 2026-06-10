'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMyPayments, getMyNotifications, markNotificationRead } from '@/lib/api/citizen';

export function usePayments() {
  return useQuery({
    queryKey: ['payments'],
    queryFn: getMyPayments,
  });
}

export function useNotifications() {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: getMyNotifications,
    refetchInterval: 30000, // Poll for new notifications every 30s for real-time feel
  });
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => markNotificationRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

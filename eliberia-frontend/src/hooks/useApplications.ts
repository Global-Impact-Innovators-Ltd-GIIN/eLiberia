'use client';

import { useQuery } from '@tanstack/react-query';
import { getMyApplications, getApplicationById, trackApplication } from '@/lib/api/applications';

export function useApplications() {
  return useQuery({
    queryKey: ['applications'],
    queryFn: getMyApplications,
  });
}

export function useApplication(id: number) {
  return useQuery({
    queryKey: ['applications', id],
    queryFn: () => getApplicationById(id),
    enabled: !!id,
  });
}

export function useTrackApplication(referenceNo: string) {
  return useQuery({
    queryKey: ['track', referenceNo],
    queryFn: () => trackApplication(referenceNo),
    enabled: !!referenceNo,
    retry: false,
  });
}

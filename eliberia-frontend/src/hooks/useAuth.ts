'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { login as loginApi } from '@/lib/api/auth';
import { useAuthStore } from '@/stores/authStore';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export function useAuth() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const logoutStore = useAuthStore((state) => state.logout);
  const queryClient = useQueryClient();

  const loginMutation = useMutation({
    mutationFn: loginApi,
    onSuccess: (data) => {
      setAuth(data.user, data.access_token);
      if (typeof window !== 'undefined') {
        localStorage.setItem('access_token', data.access_token);
      }
      toast.success('Welcome back!');
      router.push('/dashboard');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Login failed. Please check your credentials.');
    },
  });

  const logout = () => {
    logoutStore();
    queryClient.clear();
    router.push('/login');
    toast.success('Logged out successfully');
  };

  return {
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    logout,
  };
}

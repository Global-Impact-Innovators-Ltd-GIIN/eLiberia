'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';

export default function DashboardDispatcher() {
  const { user, isLoading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        // Not logged in, send to login
        router.replace('/login');
      } else if (user.role === 'citizen') {
        router.replace('/citizen/dashboard');
      } else if (user.role === 'ministry_admin' || user.role === 'super_admin') {
        router.replace('/official/dashboard');
      } else {
        router.replace('/');
      }
    }
  }, [user, isLoading, router]);

  return (
    <div className="flex h-screen w-full items-center justify-center bg-zinc-darker">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-blue border-t-transparent"></div>
        <p className="text-sm font-bold uppercase tracking-widest text-zinc-500">
          Routing to sovereign dashboard...
        </p>
      </div>
    </div>
  );
}

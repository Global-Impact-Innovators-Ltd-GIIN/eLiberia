'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';

export default function PortalDispatcher() {
  const { user, isLoading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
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
    <div className="flex bg-zinc-darker h-screen items-center justify-center text-white font-bold">
       Routing to eLiberia Portal Infrastructure...
    </div>
  );
}

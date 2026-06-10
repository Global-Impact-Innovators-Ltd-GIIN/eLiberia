'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { CitizenSidebar } from "@/components/layout/CitizenSidebar";

export default function CitizenLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) router.push('/login');
    if (!isLoading && user && user.role !== 'citizen') router.push('/dashboard');
  }, [user, isLoading, router]);

  if (isLoading) return <div className="flex bg-zinc-darker h-screen items-center justify-center text-white font-bold">Loading Infrastructure...</div>;
  if (!user || user.role !== 'citizen') return null;

  const initials = user.full_name
    .split(' ')
    .filter(Boolean)
    .map(n => n[0])
    .join('')
    .toUpperCase();

  return (
    <div className="flex bg-zinc-darker min-h-screen">
      <CitizenSidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Placeholder matching prototype */}
        <header className="h-20 bg-brand-blue-dark flex items-center justify-end px-12 border-b border-white/5 flex-shrink-0">
          <div className="flex items-center gap-4">
             <span className="text-sm font-bold text-blue-100/80">{user.full_name}</span>
             <div className="h-10 w-10 rounded-full bg-brand-gold flex items-center justify-center text-zinc-900 font-extrabold text-sm shadow-lg shadow-black/20">
               {initials}
             </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-12 bg-zinc-darker">
          {children}
        </main>
      </div>
    </div>
  );
}

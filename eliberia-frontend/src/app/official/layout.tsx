'use client';

import { OfficerSidebar } from "@/components/layout/OfficerSidebar";
import { useAuthStore } from "@/stores/authStore";
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { ChevronDown, Bell, BellRing, Settings } from "lucide-react";

export default function OfficerLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuthStore();
  const router = useRouter();

  // Mock redirect for demo if no officer role
  useEffect(() => {
    // In production, we'd check for user.role === 'officer'
  }, [user, isLoading, router]);


  return (
    <div className="flex bg-zinc-darker min-h-screen overflow-x-hidden">
      <OfficerSidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
        {/* Officer Hub Header matching prototype */}
        <header className="h-24 bg-brand-blue-dark flex items-center justify-between px-16 border-b border-white/5 flex-shrink-0 shadow-2xl">
          <div className="flex items-center gap-1.5 text-blue-100/40 text-[10px] font-black uppercase tracking-widest uppercase">
             Ministry of Internal Affairs
          </div>
          <div className="flex items-center gap-10">
             <div className="flex items-center gap-6 text-blue-100/40">
                <Bell className="h-5 w-5 hover:text-white transition-colors cursor-pointer" />
                <Settings className="h-5 w-5 hover:text-white transition-colors cursor-pointer" />
             </div>
             
             <div className="h-10 w-[1px] bg-white/10" />

             <div className="flex items-center gap-4 group cursor-pointer">
                <div className="text-right">
                   <p className="text-sm font-black text-white group-hover:text-brand-blue transition-colors leading-[1.1]">Suku Flomo</p>
                   <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-0.5">Assigned Officer</p>
                </div>
                <div className="h-12 w-12 rounded-full border border-brand-gold/30 p-1 flex items-center justify-center transition-transform group-hover:scale-105 active:scale-95">
                   <div className="h-full w-full rounded-full bg-brand-gold flex items-center justify-center text-zinc-900 font-black text-sm">
                      SF
                   </div>
                </div>
             </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-16 bg-zinc-darker">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

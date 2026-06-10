'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileStack, CheckCircle, BarChart3, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const officerItems = [
  { name: "Officer", href: "#", icon: null, header: true },
  { name: "Dashboard", href: "/official/dashboard", icon: LayoutDashboard },
  { name: "Application queue", href: "/official/queue", icon: FileStack },
  { name: "My approvals", href: "/official/approvals", icon: CheckCircle },
  { name: "Reports", href: "/official/reports", icon: BarChart3 },
  { name: "Settings", href: "/official/settings", icon: Settings },
];

export function OfficerSidebar() {
  const pathname = usePathname();

  return (
    <div className="w-80 bg-brand-blue-dark min-h-screen flex flex-col border-r border-white/5 shadow-2x">
      <div className="p-10">
        <Link href="/" className="text-3xl font-bold tracking-tight text-white flex items-center">
          e<span className="text-brand-gold">Liberia</span>
          <span className="text-xs font-medium text-blue-100/40 ml-3 mt-1.5 uppercase tracking-widest">Officer Portal</span>
        </Link>
      </div>

      <nav className="flex-1 px-6 mt-12 space-y-2">
        {officerItems.map((item, i) => {
          if (item.header) {
            return (
              <div key={i} className="px-6 py-4 text-[10px] font-black uppercase text-blue-100/40 tracking-[0.2em] mb-4">
                {item.name}
              </div>
            );
          }
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-5 px-8 py-5 rounded-2xl text-sm font-bold transition-all relative group overflow-hidden",
                isActive 
                  ? "bg-white/10 text-white shadow-xl shadow-black/20" 
                  : "text-blue-100/60 hover:bg-white/5 hover:text-white"
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-3 bottom-3 w-1 bg-brand-gold rounded-full" />
              )}
              {item.icon && <item.icon className={cn(
                "h-5 w-5 transition-transform group-hover:scale-110",
                isActive ? "text-brand-gold" : "text-blue-100/40"
              )} />}
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-8 border-t border-white/5">
        <Link 
          href="/" 
          className="flex items-center gap-4 px-6 py-4 rounded-xl text-sm font-bold text-red-100/40 hover:bg-red-500/10 hover:text-red-400 transition-all w-full"
        >
          <LogOut className="h-5 w-5" />
          Log Out
        </Link>
      </div>
    </div>
  );
}

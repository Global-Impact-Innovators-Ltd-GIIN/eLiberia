'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, CreditCard, Bell, User, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/authStore";

const menuItems = [
  { name: "Dashboard", href: "/citizen/dashboard", icon: LayoutDashboard },
  { name: "My Applications", href: "/citizen/applications", icon: FileText },
  { name: "Payments", href: "/citizen/payments", icon: CreditCard },
  { name: "Notifications", href: "/citizen/notifications", icon: Bell },
  { name: "Profile", href: "/citizen/profile", icon: User },
];

export function CitizenSidebar() {
  const pathname = usePathname();
  const { logout } = useAuthStore();

  return (
    <div className="w-72 bg-brand-blue-dark min-h-screen flex flex-col border-r border-white/5">
      <div className="p-8">
        <Link href="/" className="text-2xl font-bold tracking-tight flex items-center">
          <span className="text-white">e</span><span className="text-brand-gold">Liberia</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-8">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-6 py-4 rounded-xl text-sm font-bold transition-all group relative overflow-hidden",
                isActive 
                  ? "bg-white/10 text-white" 
                  : "text-blue-100/60 hover:bg-white/5 hover:text-white"
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-3 bottom-3 w-1 bg-brand-gold rounded-full" />
              )}
              <item.icon className={cn(
                "h-5 w-5 transition-colors",
                isActive ? "text-brand-gold" : "text-blue-100/40 group-hover:text-white"
              )} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/5">
        <button
          onClick={() => logout()}
          className="flex items-center gap-4 px-6 py-4 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-all w-full text-left"
        >
          <LogOut className="h-5 w-5" />
          Log Out
        </button>
      </div>
    </div>
  );
}

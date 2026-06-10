'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  
  // Routes where the Navbar should NOT be shown (Citizen & Officer Portals)
  const isPortalView = pathname?.startsWith('/citizen') || 
                       pathname?.startsWith('/official') ||
                       pathname?.startsWith('/officer');

  if (isPortalView) return null;

  return (
    <nav className="z-50 w-full bg-brand-blue-dark py-4">
      <div className="container mx-auto flex h-16 items-center justify-between px-6 lg:px-12">
        <div className="flex items-center">
          <Link href="/" className="text-2xl font-bold tracking-tight flex items-center">
            <span className="text-white">e</span><span className="text-brand-gold">Liberia</span>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-10 text-sm font-medium">
          <Link href="/services" className={cn("text-blue-100/80 hover:text-white transition-colors", pathname === '/services' && "text-white")}>Services</Link>
          <Link href="/track" className={cn("text-blue-100/80 hover:text-white transition-colors", pathname === '/track' && "text-white")}>Track</Link>
          <Link href="/help" className={cn("text-blue-100/80 hover:text-white transition-colors", pathname === '/help' && "text-white")}>Help</Link>
          <Link href="/contact" className={cn("text-blue-100/80 hover:text-white transition-colors", pathname === '/contact' && "text-white")}>Contact</Link>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link href="/portal" className="text-sm font-bold text-white hover:text-brand-blue transition-colors">Dashboard</Link>
              <Button 
                variant="outline" 
                onClick={() => logout()}
                className="border-white/20 text-white hover:bg-white/10 rounded-xl px-8 h-12 text-sm font-bold shadow-xl"
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-bold text-white hover:text-brand-blue transition-colors">Sign in</Link>
              <Button size="sm" asChild className="rounded-xl px-8 h-12 text-sm font-bold shadow-xl">
                 <Link href="/register">Get started</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

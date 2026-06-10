'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';
import { ShieldCheck, Mail, Lock, ArrowRight } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Relaxed demo logic - allow all logins to proceed to portal
      const mockUser = {
        id: Math.floor(Math.random() * 1000),
        full_name: email.split('@')[0], // Extract name from email for demo
        email,
        phone: "+231 000 000 000",
        national_id: "ELB-MOCK-ID",
        role: (email.includes('gov') ? 'ministry_admin' : 'citizen') as any
      };
      setAuth(mockUser as any, 'mock_token');
      toast.success('Access granted to sovereign infrastructure');
      router.push('/portal');
    } catch (error) {
      toast.error('Invalid credentials provided');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-darker px-6 py-12 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue/5 -skew-x-12 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-brand-gold/5 skew-x-12 -translate-x-1/4" />

      <div className="w-full max-w-xl space-y-12 relative z-10 animate-in fade-in zoom-in duration-700">
        <header className="text-center space-y-4">
           <Link href="/" className="text-4xl font-black tracking-tight text-white inline-flex items-center gap-2">
              e<span className="text-brand-gold">Liberia</span>
              <ShieldCheck className="h-8 w-8 text-brand-blue ml-2" />
           </Link>
           <h2 className="text-2xl font-bold text-white tracking-tight pt-4">Sign in to your account</h2>
           <p className="text-zinc-500 font-medium">Access national services and government administrative portals.</p>
        </header>

        <form onSubmit={handleLogin} className="bg-zinc-dark p-12 rounded-[3.5rem] border border-white/5 shadow-2x space-y-8">
           <div className="space-y-6">
              <div className="space-y-4">
                 <label className="text-xs font-black uppercase text-zinc-500 tracking-widest pl-2">Email Address</label>
                 <div className="relative group">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-600 group-focus-within:text-brand-blue transition-colors" />
                    <input 
                      type="email" 
                      required 
                      className="w-full h-16 bg-zinc-darker border border-white/5 rounded-2xl pl-16 pr-6 text-white font-bold focus:outline-none focus:border-brand-blue/30 shadow-xl"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@example.com"
                    />
                 </div>
              </div>

              <div className="space-y-4">
                 <div className="flex items-center justify-between pl-2">
                    <label className="text-xs font-black uppercase text-zinc-500 tracking-widest">Password</label>
                    <Link href="/forgot-password" title="Recover account" className="text-xs font-bold text-brand-blue hover:text-white transition-colors">Forgot password?</Link>
                 </div>
                 <div className="relative group">
                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-600 group-focus-within:text-brand-blue transition-colors" />
                    <input 
                      type="password" 
                      required 
                      className="w-full h-16 bg-zinc-darker border border-white/5 rounded-2xl pl-16 pr-6 text-white font-bold focus:outline-none focus:border-brand-blue/30 shadow-xl"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                    />
                 </div>
              </div>
           </div>

           <Button 
             type="submit" 
             className="w-full h-20 rounded-[1.5rem] font-black text-lg shadow-2xl shadow-blue-900/40 group relative overflow-hidden" 
             disabled={isLoading}
           >
              {isLoading ? 'Verifying credentials...' : 'Sign in to access'}
              <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
           </Button>

           <div className="text-center">
              <p className="text-sm font-medium text-zinc-500">
                 Don't have an account yet?{' '}
                 <Link href="/register" className="text-white font-bold hover:text-brand-gold transition-colors">Create account</Link>
              </p>
           </div>
        </form>

        <footer className="text-center">
           <p className="text-[10px] uppercase font-black tracking-[0.2em] text-zinc-700">Protected by eLiberia Sovereign Infrastructure</p>
        </footer>
      </div>
    </div>
  );
}

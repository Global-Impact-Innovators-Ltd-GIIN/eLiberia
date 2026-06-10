'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';
import { ShieldCheck, Mail, User, Phone, Lock, ArrowRight, Fingerprint } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirm: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirm) {
      toast.error('Passwords do not match');
      return;
    }
    setIsLoading(true);
    // Mock register
    toast.success('Sovereign account created');
    router.push('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-darker px-6 py-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-brand-blue/5 -rotate-12 translate-y-1/2" />

      <div className="w-full max-w-2xl space-y-12 relative z-10 animate-in fade-in slide-in-from-bottom duration-1000">
        <header className="text-center space-y-4">
           <Link href="/" className="text-4xl font-black tracking-tight text-white inline-flex items-center gap-2">
              e<span className="text-brand-gold">Liberia</span>
              <Fingerprint className="h-8 w-8 text-brand-blue ml-2" />
           </Link>
           <h2 className="text-3xl font-black text-white tracking-tight pt-4 uppercase">Identity Registration</h2>
           <p className="text-zinc-500 font-medium max-w-lg mx-auto">Create your official digital identity to access national services and administrative portals.</p>
        </header>

        <form onSubmit={handleRegister} className="bg-zinc-dark p-12 rounded-[3.5rem] border border-white/5 shadow-2x space-y-8">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                 <label className="text-xs font-black uppercase text-zinc-500 tracking-widest pl-2">Full Legal Name</label>
                 <div className="relative group">
                    <User className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-600 group-focus-within:text-brand-blue transition-colors" />
                    <input 
                      type="text" 
                      required 
                      className="w-full h-16 bg-zinc-darker border border-white/5 rounded-2xl pl-16 pr-6 text-white font-bold focus:outline-none focus:border-brand-blue/30 shadow-xl"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      placeholder="Moses Kollie"
                    />
                 </div>
              </div>

              <div className="space-y-4">
                 <label className="text-xs font-black uppercase text-zinc-500 tracking-widest pl-2">Email Address</label>
                 <div className="relative group">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-600 group-focus-within:text-brand-blue transition-colors" />
                    <input 
                      type="email" 
                      required 
                      className="w-full h-16 bg-zinc-darker border border-white/5 rounded-2xl pl-16 pr-6 text-white font-bold focus:outline-none focus:border-brand-blue/30 shadow-xl"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="moses@example.com"
                    />
                 </div>
              </div>

              <div className="space-y-4">
                 <label className="text-xs font-black uppercase text-zinc-500 tracking-widest pl-2">Phone Number</label>
                 <div className="relative group">
                    <Phone className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-600 group-focus-within:text-brand-blue transition-colors" />
                    <input 
                      type="tel" 
                      className="w-full h-16 bg-zinc-darker border border-white/5 rounded-2xl pl-16 pr-6 text-white font-bold focus:outline-none focus:border-brand-blue/30 shadow-xl"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+231 77 000 000"
                    />
                 </div>
              </div>

              <div className="space-y-4">
                 <label className="text-xs font-black uppercase text-zinc-500 tracking-widest pl-2">Create Password</label>
                 <div className="relative group">
                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-600 group-focus-within:text-brand-blue transition-colors" />
                    <input 
                      type="password" 
                      required 
                      className="w-full h-16 bg-zinc-darker border border-white/5 rounded-2xl pl-16 pr-6 text-white font-bold focus:outline-none focus:border-brand-blue/30 shadow-xl"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      placeholder="••••••••"
                    />
                 </div>
              </div>

              <div className="space-y-4">
                 <label className="text-xs font-black uppercase text-zinc-500 tracking-widest pl-2">Confirm Password</label>
                 <div className="relative group">
                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-600 group-focus-within:text-brand-blue transition-colors" />
                    <input 
                      type="password" 
                      required 
                      className="w-full h-16 bg-zinc-darker border border-white/5 rounded-2xl pl-16 pr-6 text-white font-bold focus:outline-none focus:border-brand-blue/30 shadow-xl"
                      value={formData.confirm}
                      onChange={(e) => setFormData({...formData, confirm: e.target.value})}
                      placeholder="••••••••"
                    />
                 </div>
              </div>
           </div>

           <Button 
             type="submit" 
             className="w-full h-20 rounded-[1.5rem] font-black text-lg bg-white text-zinc-900 border border-transparent hover:bg-white/90 shadow-2xl relative overflow-hidden group" 
             disabled={isLoading}
           >
              {isLoading ? 'Processing Registration...' : 'Create eLiberia identity'}
              <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
           </Button>

           <div className="text-center pt-4">
              <p className="text-sm font-medium text-zinc-500">
                 By creating an account, you agree to the{' '}
                 <Link href="/terms" className="text-brand-blue font-bold">Terms of Service</Link>
                 {' '}and{' '}
                 <Link href="/privacy" className="text-brand-blue font-bold">Privacy Policy</Link>.
              </p>
           </div>
        </form>

        <footer className="text-center">
           <p className="text-sm font-medium text-zinc-500">
              Already have an account?{' '}
              <Link href="/login" className="text-white font-bold hover:text-brand-gold transition-colors underline-offset-8 underline decoration-brand-gold/30 hover:decoration-brand-gold transition-all">Sign in here</Link>
           </p>
        </footer>
      </div>
    </div>
  );
}

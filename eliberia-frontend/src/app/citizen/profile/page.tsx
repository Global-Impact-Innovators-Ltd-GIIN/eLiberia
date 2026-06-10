'use client';

import { useAuthStore } from "@/stores/authStore";
import { User, Mail, Phone, MapPin, ShieldCheck, Camera, Edit3 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useState } from "react";
import { EditProfileModal } from "@/components/modals/EditProfileModal";

export default function ProfilePage() {
  const { user } = useAuthStore();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  if (!user) return null;

  const initials = user.full_name
    .split(' ')
    .filter(Boolean)
    .map(n => n[0])
    .join('')
    .toUpperCase();

  return (
    <div className="max-w-4xl space-y-12 animate-in fade-in duration-1000 pb-24 relative">
      <header className="space-y-1">
        <h1 className="text-3xl font-bold text-white tracking-tight">Personal Profile</h1>
        <p className="text-zinc-500 font-medium">Manage your national identity and account security settings.</p>
      </header>

      <div className="bg-zinc-dark rounded-[3rem] border border-white/5 shadow-2xl p-12 relative overflow-hidden group/hero">
        {/* Background glow effects matching prototype standard */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gold/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/3" />

        <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
          {/* Avatar Section */}
          <div className="relative group cursor-pointer" onClick={() => setIsEditModalOpen(true)}>
             <div className="h-40 w-40 rounded-full bg-brand-blue flex items-center justify-center text-zinc-900 text-5xl font-black shadow-2xl shadow-blue-900/50 group-hover:scale-105 transition-transform">
               {initials}
             </div>
             <div className="absolute bottom-2 right-2 p-3 bg-zinc-dark border border-white/10 rounded-full text-white shadow-xl hover:bg-zinc-800 transition-colors">
                <Camera className="h-5 w-5" />
             </div>
             <div className="absolute inset-0 bg-black/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs font-bold text-white uppercase tracking-widest">
               Change Image
             </div>
          </div>

          {/* Identity Summary */}
          <div className="space-y-4 text-center md:text-left flex-1">
             <h2 className="text-5xl font-black text-white tracking-tight leading-none">{user.full_name}</h2>
             <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <div className="px-5 py-1.5 rounded-full bg-brand-blue-light/5 border border-brand-blue/20 text-brand-blue text-[10px] font-black uppercase tracking-[0.2em]">
                   Citizen Account
                </div>
                <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-widest">
                   <ShieldCheck className="h-4 w-4 text-green-500/80" />
                   Verified Infrastructure ID
                </div>
             </div>
          </div>

          <Button 
            variant="outline" 
            onClick={() => setIsEditModalOpen(true)}
            className="border-white/5 bg-white/5 text-white hover:bg-white/10 rounded-[1.5rem] h-16 px-10 flex items-center gap-3 font-bold text-lg transition-all active:scale-95 shadow-xl shadow-black/20"
          >
             <Edit3 className="h-5 w-5 opacity-70" />
             Edit Profile
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-zinc-dark p-12 rounded-[3.5rem] border border-white/5 space-y-10 group/card shadow-2xl transition-all hover:border-white/10">
           <h3 className="text-xl font-bold text-white flex items-center gap-3">
              <User className="text-brand-blue h-5 w-5" />
              Contact Information
           </h3>
           <div className="space-y-8">
              <div className="space-y-2">
                 <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest pl-1">Email Address</label>
                 <div className="p-5 bg-zinc-darker rounded-2xl border border-white/5 text-zinc-400 font-bold opacity-60">
                   {user.email}
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest pl-1">Phone Number</label>
                 <Input className="bg-zinc-darker border-white/5 h-14 rounded-2xl font-bold" placeholder="+231 88 000 000" />
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest pl-1">Residential Address</label>
                 <Input className="bg-zinc-darker border-white/5 h-14 rounded-2xl font-bold" placeholder="Monrovia, Liberia" />
              </div>
           </div>
        </div>

        <div className="bg-zinc-dark p-12 rounded-[3.5rem] border border-white/5 space-y-10 group/card shadow-2xl transition-all hover:border-white/10">
           <h3 className="text-xl font-bold text-white flex items-center gap-3">
              <ShieldCheck className="text-brand-blue h-5 w-5" />
              Security & Access
           </h3>
           <div className="space-y-6">
              <div className="p-8 rounded-[2rem] bg-zinc-darker border border-white/5 flex items-center justify-between group/toggle cursor-pointer hover:border-brand-blue/30 transition-all">
                 <div className="space-y-1">
                    <p className="text-sm font-bold text-white">Two-Factor Authentication</p>
                    <p className="text-xs text-zinc-500 font-medium">Encryption: AES-256</p>
                 </div>
                 <div className="h-8 w-14 rounded-full bg-zinc-800 relative p-1 group-hover/toggle:bg-zinc-700 transition-colors">
                    <div className="absolute left-1 top-1 h-6 w-6 rounded-full bg-zinc-500 shadow-lg" />
                 </div>
              </div>
              
              <div className="p-8 rounded-[2rem] bg-zinc-darker border border-white/5 flex items-center justify-between group/btn cursor-pointer hover:border-brand-blue/30 transition-all">
                 <div className="space-y-1">
                    <p className="text-sm font-bold text-white">Password Signature</p>
                    <p className="text-xs text-zinc-500 font-medium tracking-tight">Last changed 90 days ago.</p>
                 </div>
                 <Button variant="outline" size="sm" className="h-10 text-[10px] font-black uppercase tracking-widest border-white/10 rounded-xl px-6 bg-white/5 hover:bg-white/10 text-white shadow-lg">Change</Button>
              </div>
           </div>
        </div>
      </div>

      <EditProfileModal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} />
    </div>
  );
}

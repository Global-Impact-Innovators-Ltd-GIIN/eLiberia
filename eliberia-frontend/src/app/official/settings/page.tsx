'use client';

import { Settings, Shield, User, Lock, Bell, Moon, Smartphone, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

const categories = [
  { id: "account", label: "Account Configuration", icon: User, desc: "Suku Flomo · Ministry of Internal Affairs" },
  { id: "security", label: "Security & Signature", icon: Lock, desc: "High Entropy Encrypted Signature Key" },
  { id: "alerts", label: "Alert Infrastructure", icon: Bell, desc: "Real-time Priority Push Notifications" },
  { id: "system", label: "Sovereign Preferences", icon: Moon, desc: "Interface Language & Theme Controls" },
];

export default function OfficerSettingsPage() {
  return (
    <div className="space-y-12 animate-in fade-in duration-1000">
      <header className="space-y-4 border-b border-white/5 pb-8">
        <h1 className="text-4xl font-black text-white tracking-tight uppercase">Officer Settings</h1>
        <p className="text-zinc-500 font-medium tracking-tight">Configure your administrative environment and signature credentials.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
         {categories.map((cat, i) => (
           <div key={i} className="p-10 rounded-[3rem] bg-zinc-dark border border-white/5 space-y-8 group hover:border-brand-blue transition-all shadow-2xl cursor-pointer">
              <div className="flex items-center gap-6">
                 <div className="h-20 w-20 rounded-[2rem] bg-zinc-darker border border-white/5 flex items-center justify-center text-zinc-500 group-hover:bg-brand-blue group-hover:text-zinc-900 transition-all shadow-xl">
                    <cat.icon className="h-10 w-10 transition-transform group-hover:scale-110" />
                 </div>
                 <div className="space-y-1">
                    <h4 className="text-xl font-extrabold text-white">{cat.label}</h4>
                    <p className="text-xs text-zinc-500 font-medium tracking-tight uppercase">{cat.desc}</p>
                 </div>
              </div>
              
              <div className="flex flex-col gap-4 text-sm font-bold text-zinc-400 group-hover:text-blue-100 transition-colors pl-2">
                 <p className="flex items-center gap-3">
                    <span className="h-1 w-1 bg-brand-blue rounded-full" />
                    Authorized Access Node
                 </p>
                 <p className="flex items-center gap-3">
                    <span className="h-1 w-1 bg-brand-blue rounded-full" />
                    Digital Signature Verified
                 </p>
              </div>
           </div>
         ))}
      </div>

      <div className="p-12 rounded-[3.5rem] bg-brand-blue text-white flex flex-col md:flex-row items-center gap-12 group shadow-2xl shadow-blue-900/40 mt-12 relative overflow-hidden">
         <div className="space-y-2 flex-1 relative z-10">
            <h4 className="text-2xl font-black text-white">Advanced Configuration</h4>
            <p className="text-blue-100/70 font-medium leading-relaxed">Request high-level privilege escalations or structural ministry changes.</p>
         </div>
         <Button variant="outline" className="px-12 py-5 rounded-[2rem] bg-white text-brand-blue font-extrabold text-lg shadow-2xl border-transparent hover:scale-105 active:scale-95 transition-all relative z-10">
            Contact Admin
         </Button>
         <Settings className="absolute -bottom-10 -right-10 h-64 w-64 opacity-10 group-hover:opacity-20 transition-all animate-[spin_60s_linear_infinite]" />
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, ShieldCheck, ArrowRight, Building2, User, Globe, Briefcase, Calculator, Scale, HeartPulse, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const SERVICE_CATEGORIES = [
  { id: 'identity', name: 'Identity & Registration', icon: User, count: 8, color: 'text-blue-500' },
  { id: 'immigration', name: 'Immigration & Travel', icon: Globe, count: 4, color: 'text-emerald-500' },
  { id: 'business', name: 'Business & Trade', icon: Briefcase, count: 12, color: 'text-amber-500' },
  { id: 'tax', name: 'Tax & Revenue', icon: Calculator, count: 6, color: 'text-purple-500' },
  { id: 'legal', name: 'Legal & Justice', icon: Scale, count: 3, color: 'text-rose-500' },
  { id: 'health', name: 'Health & Social', icon: HeartPulse, count: 9, color: 'text-cyan-500' },
  { id: 'local', name: 'Local Government', icon: MapPin, count: 15, color: 'text-orange-500' },
  { id: 'other', name: 'Other Services', icon: Building2, count: 5, color: 'text-zinc-500' },
];

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-zinc-darker pb-24">
      {/* Search Hero Section */}
      <section className="relative h-[450px] flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-brand-blue/5 backdrop-blur-3xl animate-pulse" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-[120px]" />
        
        <div className="relative z-10 w-full max-w-4xl px-8 text-center space-y-10 animate-in fade-in slide-in-from-top duration-700">
           <header className="space-y-4">
              <h1 className="text-6xl font-black tracking-tight text-white uppercase">Sovereign Service Catalog</h1>
              <p className="text-xl text-zinc-500 font-medium max-w-2xl mx-auto">Discover and access all digital public services provided by the Republic of Liberia in one central ecosystem.</p>
           </header>

           <div className="relative group max-w-3xl mx-auto">
              <Search className="absolute left-8 top-1/2 -translate-y-1/2 h-6 w-6 text-zinc-500 group-focus-within:text-brand-blue transition-colors" />
              <input 
                type="text" 
                placeholder="Search for a service (e.g. Birth Certificate, Passport, Business License)..."
                className="w-full h-24 bg-zinc-dark border border-white/10 rounded-[2rem] pl-20 pr-8 text-white font-bold text-lg focus:outline-none focus:border-brand-blue/30 shadow-2xl transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-4">
                 <button className="p-4 bg-zinc-darker rounded-xl border border-white/5 text-zinc-500 hover:text-white transition-colors">
                    <Filter className="h-5 w-5" />
                 </button>
              </div>
           </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-8 py-20 space-y-24">
         {/* Categories Grid */}
         <section className="space-y-12">
            <div className="flex items-end justify-between border-b border-white/5 pb-8">
               <div className="space-y-2">
                  <h2 className="text-xs font-black uppercase tracking-[0.3em] text-brand-blue">Category Explorer</h2>
                  <p className="text-4xl font-bold text-white tracking-tight">Browse by Sector</p>
               </div>
               <Link href="/track" className="text-sm font-bold text-brand-gold hover:underline">Track an existing application →</Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
               {SERVICE_CATEGORIES.map((cat) => (
                 <Link 
                   key={cat.id} 
                   href={`/services/${cat.id}`}
                   className="group p-8 bg-zinc-dark rounded-[2.5rem] border border-white/5 hover:border-brand-blue/30 transition-all hover:translate-y-[-4px] relative overflow-hidden"
                 >
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                       <cat.icon className="h-24 w-24" />
                    </div>
                    <div className="relative z-10 space-y-6">
                       <div className={`p-4 rounded-2xl bg-zinc-darker w-fit border border-white/5 ${cat.color}`}>
                          <cat.icon className="h-8 w-8" />
                       </div>
                       <div>
                          <h3 className="text-lg font-black text-white leading-tight">{cat.name}</h3>
                          <p className="text-sm font-bold text-zinc-500 pt-1">{cat.count} Active Services</p>
                       </div>
                    </div>
                 </Link>
               ))}
            </div>
         </section>

         {/* Trending Services */}
         <section className="space-y-12">
            <div className="flex items-end justify-between border-b border-white/5 pb-8">
                <div className="space-y-2">
                   <h2 className="text-xs font-black uppercase tracking-[0.3em] text-brand-gold">Global Priority</h2>
                   <p className="text-4xl font-bold text-white tracking-tight">Trending National Services</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {[
                 { title: "Passport Application", ministry: "Ministry of Foreign Affairs", fee: "$50.00", time: "7-14 Days" },
                 { title: "Business Registration", ministry: "Liberia Business Registry", fee: "$120.00", time: "3 Days" },
                 { title: "Birth Certificate", ministry: "Ministry of Health", fee: "$5.00", time: "48 Hours" },
                 { title: "Tax Identification (TIN)", ministry: "LRA - Revenue Authority", fee: "Free", time: "Instant" }
               ].map((service, idx) => (
                 <div key={idx} className="group p-10 bg-zinc-dark rounded-[3rem] border border-white/5 hover:border-brand-gold/30 transition-all flex items-center justify-between">
                    <div className="space-y-2">
                       <p className="text-[10px] font-black uppercase tracking-widest text-zinc-600">{service.ministry}</p>
                       <h3 className="text-2xl font-black text-white">{service.title}</h3>
                       <div className="flex items-center gap-4 text-sm font-bold pt-4">
                          <span className="text-brand-gold">{service.fee}</span>
                          <span className="text-zinc-500">•</span>
                          <span className="text-zinc-500">{service.time}</span>
                       </div>
                    </div>
                    <Button variant="outline" className="rounded-full h-16 w-16 p-0 border-white/10 hover:bg-brand-gold hover:text-black transition-all">
                       <ArrowRight className="h-6 w-6" />
                    </Button>
                 </div>
               ))}
            </div>
         </section>
      </main>

      {/* Footer Branding */}
      <footer className="text-center py-10 opacity-30">
          <p className="text-xs font-black uppercase tracking-widest text-zinc-500 underline decoration-brand-blue decoration-2 underline-offset-8">eLiberia Sovereign Network • Republic of Liberia</p>
      </footer>
    </div>
  );
}

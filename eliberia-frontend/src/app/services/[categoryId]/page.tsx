'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Search, ShieldCheck, ChevronRight, Calculator, FileText, User, Globe, Briefcase, Scale, HeartPulse, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const SERVICE_DATA: any = {
  identity: {
    name: 'Identity & Civil Status',
    icon: User,
    color: 'text-blue-500',
    services: [
      { id: 'national-id', title: 'National ID Registration', fee: '$10.00', time: '5-7 Days', description: 'First-time issuance or renewal of the Liberian Biometric National ID.' },
      { id: 'birth-cert', title: 'Certified Birth Certificate', fee: '$5.00', time: '48 Hours', description: 'Official certified copy of birth registration.' },
      { id: 'marriage-license', title: 'Marriage License', fee: '$25.00', time: '3 Days', description: 'Legal authorization for marriage ceremonies.' },
    ]
  },
  immigration: {
    name: 'Immigration & Travel',
    icon: Globe,
    color: 'text-emerald-500',
    services: [
      { id: 'passport-standard', title: 'Ordinary Passport (32 Pages)', fee: '$50.00', time: '14 Days', description: 'Standard passport for Liberian citizens.' },
      { id: 'visa-on-arrival', title: 'Visa on Arrival Authorization', fee: '$150.00', time: 'Instant', description: 'Pre-approval for visitors entering Liberia.' },
      { id: 'alien-residence', title: 'Alien Residence Permit', fee: '$200.00', time: '7 Days', description: 'Annual residence permit for foreign nationals.' },
    ]
  },
  business: {
    name: 'Business & Trade',
    icon: Briefcase,
    color: 'text-amber-500',
    services: [
      { id: 'business-reg', title: 'Business Registration (LLC)', fee: '$120.00', time: '3 Days', description: 'Official registration for Limited Liability Companies.' },
      { id: 'trade-license', title: 'Import/Export License', fee: '$300.00', time: '5 Days', description: 'Authorization for international trade activities.' },
      { id: 'trademark-reg', title: 'Trademark Registration', fee: '$450.00', time: '30 Days', description: 'Intellectual property protection for brand names.' },
    ]
  },
  tax: {
    name: 'Tax & Revenue',
    icon: Calculator,
    color: 'text-purple-500',
    services: [
      { id: 'tin-reg', title: 'TIN Registration', fee: 'Free', time: 'Instant', description: 'Tax Identification Number for individuals and businesses.' },
      { id: 'tax-clearance', title: 'Tax Clearance Certificate', fee: '$15.00', time: '24 Hours', description: 'Proof of tax compliance for government contracts.' },
    ]
  }
};

export default function CategoryPage({ params }: { params: Promise<{ categoryId: string }> }) {
  const unwrappedParams = use(params);
  const router = useRouter();
  const categoryId = unwrappedParams.categoryId;
  const category = SERVICE_DATA[categoryId] || SERVICE_DATA.identity;

  return (
    <div className="min-h-screen bg-zinc-darker text-white pb-24">
      {/* Navigation Header */}
      <nav className="h-20 border-b border-white/5 bg-zinc-dark/90 backdrop-blur-xl px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-6">
           <button onClick={() => router.push('/services')} className="p-3 hover:bg-white/5 rounded-xl transition-colors">
              <ArrowLeft className="h-5 w-5" />
           </button>
           <h1 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
              <category.icon className={`h-6 w-6 ${category.color}`} />
              {category.name}
           </h1>
        </div>
        <div className="flex items-center gap-3 bg-zinc-darker px-4 py-2 rounded-full border border-white/5">
           <ShieldCheck className="h-4 w-4 text-brand-blue" />
           <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Ministry Integrated API</span>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-8 py-16 space-y-12">
         {/* Category Info */}
         <header className="space-y-4">
            <h2 className="text-4xl font-black italic tracking-tight">{category.name} <span className="text-brand-blue">Catalog</span></h2>
            <p className="text-zinc-500 font-medium max-w-2xl">Access authenticated digital services provided by the Republic of Liberia. All applications are directly routed to the corresponding ministry queue.</p>
         </header>

         {/* Services List */}
         <div className="grid grid-cols-1 gap-6">
            {category.services.map((service: any) => (
              <div 
                key={service.id} 
                className="group bg-zinc-dark rounded-[3rem] border border-white/5 p-10 hover:border-brand-blue/30 transition-all shadow-2xl flex items-center justify-between"
              >
                 <div className="space-y-4 flex-1">
                    <div className="flex items-center gap-4">
                       <h3 className="text-2xl font-black tracking-tight">{service.title}</h3>
                       <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-500">Priority 24/7</span>
                    </div>
                    <p className="text-zinc-500 max-w-xl font-medium leading-relaxed">{service.description}</p>
                    <div className="flex items-center gap-6 pt-2">
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Processing Fee</span>
                          <span className="text-lg font-black text-brand-gold">{service.fee}</span>
                       </div>
                       <div className="w-[1px] h-8 bg-white/10" />
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Turnaround Time</span>
                          <span className="text-lg font-black text-white">{service.time}</span>
                       </div>
                    </div>
                 </div>
                 
                 <Button asChild className="h-20 px-12 rounded-[1.5rem] bg-brand-blue hover:bg-brand-blue-dark text-white font-black uppercase tracking-widest shadow-2xl shadow-blue-900/40">
                    <Link href={`/apply/${service.id}`}>
                       Start Application
                       <ChevronRight className="ml-3 h-5 w-5" />
                    </Link>
                 </Button>
              </div>
            ))}
         </div>

         {/* Support Section */}
         <footer className="mt-12 p-12 bg-brand-blue/5 rounded-[3rem] border border-brand-blue/10 flex items-center justify-between">
            <div className="space-y-2">
               <h3 className="text-xl font-black italic">Need Assistance?</h3>
               <p className="text-sm font-medium text-zinc-500">Contact the eLiberia specialized technical team for multi-ministry support.</p>
            </div>
            <Button variant="outline" className="rounded-2xl border-brand-blue/20 text-brand-blue h-14 px-8">Contact Support</Button>
         </footer>
      </main>
    </div>
  );
}

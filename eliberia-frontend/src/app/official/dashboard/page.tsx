'use client';

import { 
  Users, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  Filter, 
  ArrowRight, 
  FileText, 
  Search, 
  Bell, 
  Briefcase,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Queue today", value: 24, diff: "4 new", diffColor: "text-amber-500 bg-amber-500/10", icon: Users },
  { label: "Approved today", value: 11, diff: "on track", diffColor: "text-green-500 bg-green-500/10", icon: CheckCircle },
  { label: "Overdue (SLA)", value: 2, diff: "urgent", diffColor: "text-red-500 bg-red-500/10 border-red-500/20", icon: Clock },
  { label: "Revenue today", value: "$1,840", diff: "USD", diffColor: "text-zinc-500 bg-zinc-500/10", icon: DollarSign },
];

const pendingApplications = [
  { ref: "ELB-28241", applicant: "Moses Kollie", service: "Passport", status: "under_review" as const, action: "Review" },
  { ref: "ELB-28239", applicant: "Grace Toe", service: "Birth Cert.", status: "submitted" as const, action: "Open" },
  { ref: "ELB-28231", applicant: "James Sirleaf", service: "Police Clear.", status: "pending_docs" as const, action: "Request" },
];

export default function OfficerDashboard() {
  return (
    <div className="space-y-12 animate-in fade-in duration-1000 pb-24">
      {/* Page Title & Context matching prototype */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b pb-12 border-white/5 gap-8">
        <div className="space-y-4">
           <div className="flex items-center gap-2 text-[10px] font-black uppercase text-zinc-500 tracking-[0.2em] mb-1">
              Government Officer Portal
           </div>
           <h1 className="text-4xl font-extrabold text-white tracking-tight leading-none uppercase">
              Application Queue
           </h1>
           <p className="text-lg text-zinc-500 font-medium max-w-lg leading-relaxed">
              Reviewing and processing digital service requests for the Ministry of Internal Affairs.
           </p>
        </div>
        
        <div className="p-8 px-10 rounded-[2.5rem] bg-zinc-dark border border-white/5 shadow-2x transition-all hover:bg-white/[0.03] active:scale-95 cursor-default group">
           <div className="text-[10px] font-black uppercase text-zinc-600 tracking-[0.2em] mb-2 uppercase group-hover:text-brand-blue transition-colors">Queue Priority</div>
           <div className="text-3xl font-black text-brand-blue tracking-tighter uppercase">High Speed</div>
        </div>
      </div>

      {/* Stats Cards matching high-fidelity layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-zinc-dark p-8 rounded-[2.5rem] border border-white/5 shadow-xl hover:shadow-2xl transition-all hover:scale-[1.02] cursor-default group">
            <div className="flex items-center justify-between mb-8">
               <div className="h-10 w-10 flex items-center justify-center rounded-2xl bg-zinc-darker text-zinc-500 group-hover:text-brand-blue transition-colors">
                  <stat.icon className="h-5 w-5" />
               </div>
               <span className={cn("text-[8px] font-black uppercase px-2.5 py-1 rounded-full tracking-widest leading-none flex items-center gap-1", stat.diffColor)}>
                  {stat.diff === 'urgent' && <AlertCircle className="h-2 w-2" />}
                  {stat.diff}
               </span>
            </div>
            <div className="space-y-1">
               <h3 className="text-4xl font-black text-white tracking-tighter">{stat.value}</h3>
               <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Queue Section matching prototype table interface */}
      <div className="bg-zinc-dark rounded-[3rem] border border-white/5 shadow-2xl overflow-hidden mt-8">
        <div className="p-10 border-b border-white/5 flex items-center justify-between">
           <h3 className="text-xl font-bold text-white tracking-tight">Pending applications</h3>
           <div className="flex items-center gap-2 p-1 bg-zinc-darker rounded-full border border-white/5">
              <button className="bg-brand-blue px-5 py-2.5 rounded-full text-[10px] font-black uppercase text-white shadow-lg tracking-widest">All</button>
              <button className="px-5 py-2.5 rounded-full text-[10px] font-black uppercase text-zinc-500 hover:text-white transition-colors tracking-widest">Passport</button>
              <button className="px-5 py-2.5 rounded-full text-[10px] font-black uppercase text-zinc-500 hover:text-white transition-colors tracking-widest">Clearance</button>
           </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
             <thead className="bg-white/[0.02]">
                <tr className="text-[10px] uppercase font-black text-zinc-600 tracking-[0.2em] border-b border-white/5">
                   <th className="px-10 py-5">Ref No</th>
                   <th className="px-10 py-5">Applicant</th>
                   <th className="px-10 py-5">Service</th>
                   <th className="px-10 py-5">Status</th>
                   <th className="px-10 py-5 text-right">Action</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-white/5">
                {pendingApplications.map((app, i) => (
                   <tr key={i} className="group hover:bg-white/[0.03] transition-colors">
                      <td className="px-10 py-8 text-sm font-bold text-zinc-500">{app.ref}</td>
                      <td className="px-10 py-8 text-sm font-bold text-white uppercase tracking-tight">{app.applicant}</td>
                      <td className="px-10 py-8 text-sm font-bold text-zinc-400">{app.service}</td>
                      <td className="px-10 py-8">
                         <StatusBadge status={app.status} className="bg-white/5 text-zinc-300 border border-white/5 lowercase font-medium px-4 h-8" />
                      </td>
                      <td className="px-10 py-8 text-right">
                         <Button 
                           variant="outline" 
                           size="sm" 
                           className="border-white/5 bg-zinc-dark border text-zinc-400 hover:text-white hover:border-white/20 rounded-2xl h-14 px-10 flex items-center gap-2 ml-auto shadow-xl transition-all active:scale-95 text-lg font-bold"
                         >
                           {app.action}
                         </Button>
                      </td>
                   </tr>
                ))}
             </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

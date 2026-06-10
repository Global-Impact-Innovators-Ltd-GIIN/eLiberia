'use client';

import { FileStack, Search, Filter, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";

const queueItems = [
  { ref: "ELB-28241", applicant: "Moses Kollie", service: "Passport", status: "under_review" as const, priority: "High" },
  { ref: "ELB-28239", applicant: "Grace Toe", service: "Birth Certificate", status: "submitted" as const, priority: "Normal" },
  { ref: "ELB-28231", applicant: "James Sirleaf", service: "Police Clearance", status: "pending_docs" as const, priority: "Urgent" },
  { ref: "ELB-28211", applicant: "Sarah Nagbe", service: "Business License", status: "submitted" as const, priority: "Normal" },
];

export default function OfficerQueuePage() {
  return (
    <div className="space-y-12 animate-in fade-in duration-1000">
      <header className="flex flex-col md:flex-row md:items-end justify-between border-b pb-8 border-white/5 gap-6">
        <div className="space-y-4">
           <h1 className="text-4xl font-black text-white tracking-tight uppercase">Government Queue</h1>
           <p className="text-zinc-500 font-medium">Processing active digital service requests for the Ministry.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 group-focus-within:text-brand-blue transition-colors" />
              <input className="bg-zinc-dark border border-white/5 rounded-2xl h-14 pl-12 pr-6 text-sm font-bold text-white focus:outline-none focus:border-brand-blue/30 w-64 shadow-xl" placeholder="Search ref or name..." />
           </div>
           <Button variant="outline" className="h-14 w-14 rounded-2xl border-white/5 bg-zinc-dark flex items-center justify-center text-zinc-400 hover:text-white">
              <Filter className="h-5 w-5" />
           </Button>
        </div>
      </header>

      <div className="bg-zinc-dark rounded-[2.5rem] border border-white/5 shadow-2x overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
             <thead className="bg-white/5">
                <tr className="text-[10px] uppercase font-black text-zinc-500 tracking-[0.2em]">
                   <th className="px-10 py-5">Ref No</th>
                   <th className="px-10 py-5">Applicant</th>
                   <th className="px-10 py-5">Service</th>
                   <th className="px-10 py-5">Priority</th>
                   <th className="px-10 py-5">Status</th>
                   <th className="px-10 py-5 text-right">Review</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-white/5">
                {queueItems.map((item, i) => (
                   <tr key={i} className="group hover:bg-white/[0.03] transition-colors">
                      <td className="px-10 py-8 text-sm font-bold text-zinc-500">{item.ref}</td>
                      <td className="px-10 py-8 text-sm font-black text-white uppercase tracking-tight">{item.applicant}</td>
                      <td className="px-10 py-8 text-sm font-bold text-zinc-400">{item.service}</td>
                      <td className="px-10 py-8">
                         <span className={`text-[10px] font-black uppercase tracking-widest ${item.priority === 'Urgent' ? 'text-red-500' : item.priority === 'High' ? 'text-amber-500' : 'text-zinc-500'}`}>
                            {item.priority}
                         </span>
                      </td>
                      <td className="px-10 py-8">
                         <StatusBadge status={item.status} className="bg-white/5 text-zinc-300 border border-white/5 lowercase font-medium px-4 h-8" />
                      </td>
                      <td className="px-10 py-8 text-right">
                         <Button variant="outline" size="sm" className="h-12 border-white/5 bg-zinc-dark border text-zinc-400 hover:text-white hover:border-white/20 rounded-xl px-8 flex items-center gap-2 ml-auto shadow-lg transition-all active:scale-95 font-bold">
                            Review
                            <ArrowRight className="h-4 w-4" />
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

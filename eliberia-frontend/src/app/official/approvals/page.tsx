'use client';

import { CheckCircle, Clock, Check, X, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";

const recentApprovals = [
  { ref: "ELB-28198", applicant: "Grace Toe", service: "Birth Certificate", approved_at: "Apr 2, 2025", officer: "Suku Flomo" },
  { ref: "ELB-28155", applicant: "Pewee Roberts", service: "Police Clearance", approved_at: "Apr 2, 2025", officer: "Suku Flomo" },
  { ref: "ELB-28140", applicant: "Saybah Kollie", service: "Business License", approved_at: "Apr 1, 2025", officer: "Suku Flomo" },
];

export default function ApprovalsPage() {
  return (
    <div className="space-y-12 animate-in fade-in duration-1000">
      <header className="space-y-4 border-b border-white/5 pb-8">
        <div className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-green-500">
           <ShieldCheck className="h-4 w-4" />
           Official Approvals Audit
        </div>
        <h1 className="text-4xl font-black text-white tracking-tight uppercase">My Approvals</h1>
        <p className="text-zinc-500 font-medium">History of all digital service requests approved under your signature.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
         <div className="bg-zinc-dark p-10 rounded-[2.5rem] border border-white/5 space-y-4 group">
            <CheckCircle className="h-10 w-10 text-green-500 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-5xl font-black text-white tracking-tighter">142</h3>
            <p className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Total Lifecycle Approvals</p>
         </div>
         <div className="bg-zinc-dark p-10 rounded-[2.5rem] border border-white/5 space-y-4 group">
            <Clock className="h-10 w-10 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-5xl font-black text-white tracking-tighter">11</h3>
            <p className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Approvals This Week</p>
         </div>
      </div>

      <div className="bg-zinc-dark rounded-[3rem] border border-white/5 shadow-2xl overflow-hidden mt-8">
        <div className="p-10 border-b border-white/5 text-xl font-bold text-white tracking-tight">Recent Decision Logs</div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
             <thead className="bg-white/5">
                <tr className="text-[10px] uppercase font-black text-zinc-500 tracking-[0.2em]">
                   <th className="px-10 py-5">Ref No</th>
                   <th className="px-10 py-5">Applicant</th>
                   <th className="px-10 py-5">Service</th>
                   <th className="px-10 py-5">Decision Date</th>
                   <th className="px-10 py-5 text-right">Audit</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-white/5">
                {recentApprovals.map((app, i) => (
                   <tr key={i} className="group hover:bg-white/[0.03] transition-colors">
                      <td className="px-10 py-8 text-sm font-bold text-zinc-500">{app.ref}</td>
                      <td className="px-10 py-8 text-sm font-black text-white uppercase tracking-tight">{app.applicant}</td>
                      <td className="px-10 py-8 text-sm font-bold text-zinc-400">{app.service}</td>
                      <td className="px-10 py-8 text-sm font-medium text-zinc-500 tracking-tight">{app.approved_at}</td>
                      <td className="px-10 py-8 text-right">
                         <div className="h-12 w-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-500 ml-auto group-hover:bg-green-500 group-hover:text-zinc-900 transition-all cursor-pointer">
                            <Check className="h-5 w-5" />
                         </div>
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

'use client';

import { useAuthStore } from "@/stores/authStore";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Plus, ChevronDown, Download, Eye } from "lucide-react";
import { StatusBadge } from "@/components/ui/Badge";
import { format } from "date-fns";

export default function DashboardPage() {
  const { user } = useAuthStore();

  if (!user) return null;

  const firstName = user.full_name.split(' ')[0];
  const currentDate = format(new Date(), "EEEE, d MMMM yyyy");

  const stats = [
    { label: "Total applications", value: 5, color: "text-blue-500" },
    { label: "Pending review", value: 2, color: "text-amber-500" },
    { label: "Approved / complete", value: 3, color: "text-green-500" },
  ];

  const recentApplications = [
    { ref: "ELB-28241", service: "Passport Application", status: "under_review" as const, action: "View" },
    { ref: "ELB-28198", service: "Birth Certificate", status: "approved" as const, action: "Download" },
    { ref: "ELB-28155", service: "Police Clearance", status: "submitted" as const, action: "View" },
  ];

  return (
    <div className="max-w-6xl space-y-12 animate-in fade-in duration-1000">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Welcome back, {firstName}
          </h1>
          <p className="text-zinc-500 font-medium">{currentDate}</p>
        </div>
        <Button variant="primary" className="bg-zinc-dark border border-white/10 hover:bg-zinc-800 text-white rounded-xl h-12 px-8 flex items-center gap-2 group" asChild>
           <Link href="/services">
             <Plus className="h-4 w-4 group-hover:rotate-90 transition-transform" />
             Apply for service
           </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-zinc-dark p-8 rounded-3xl border border-white/5 shadow-xl">
             <h4 className={`text-4xl font-bold mb-2 ${stat.color}`}>{stat.value}</h4>
             <p className="text-zinc-500 text-sm font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Applications Table */}
      <div className="bg-zinc-dark rounded-[2.5rem] border border-white/5 shadow-2x overflow-hidden">
        <div className="p-8 border-b border-white/5">
           <h3 className="text-xl font-bold text-white tracking-tight">Recent applications</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
             <thead className="bg-white/5">
                <tr className="text-[10px] uppercase font-black text-zinc-500 tracking-[0.2em]">
                   <th className="px-8 py-4">Ref No</th>
                   <th className="px-8 py-4">Service</th>
                   <th className="px-8 py-4 text-center">Status</th>
                   <th className="px-8 py-4 text-right">Action</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-white/5">
                {recentApplications.map((app, i) => (
                   <tr key={i} className="group hover:bg-white/5 transition-colors">
                      <td className="px-8 py-6 text-sm font-bold text-zinc-400">{app.ref}</td>
                      <td className="px-8 py-6 text-sm font-bold text-white">{app.service}</td>
                      <td className="px-8 py-6 text-center">
                         <StatusBadge status={app.status} className="bg-white/5 text-zinc-300 border border-white/5 lowercase font-medium px-4" />
                      </td>
                      <td className="px-8 py-6 text-right">
                         <Button 
                           variant="outline" 
                           size="sm" 
                           className="border-white/10 text-zinc-400 hover:text-white hover:border-white/20 rounded-xl px-6 h-10 flex items-center gap-2 ml-auto"
                         >
                           {app.action === 'Download' ? <Download className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                           {app.action}
                         </Button>
                      </td>
                   </tr>
                ))}
             </tbody>
          </table>
        </div>
      </div>

      {/* Pagination/Bottom Indicator Placeholder */}
      <div className="flex justify-center pt-8">
         <div className="h-12 w-12 rounded-full bg-zinc-dark border border-white/10 flex items-center justify-center text-zinc-500 hover:text-white transition-colors cursor-pointer">
            <ChevronDown className="h-6 w-6 animate-bounce" />
         </div>
      </div>
    </div>
  );
}

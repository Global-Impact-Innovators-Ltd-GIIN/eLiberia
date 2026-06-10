'use client';

import { BarChart3, TrendingUp, PieChart, Download, Calendar, Filter } from "lucide-react";
import { Button } from "@/components/ui/Button";

const reports = [
  { name: "Monthly Service Usage", type: "Distribution", date: "Apr 2, 2025", size: "2.4 MB" },
  { name: "Officer Efficiency Report", type: "Performance", date: "Apr 1, 2025", size: "1.1 MB" },
  { name: "Revenue Collection Summary", type: "Financial", date: "Mar 31, 2025", size: "4.8 MB" },
];

export default function ReportsPage() {
  return (
    <div className="space-y-12 animate-in fade-in duration-1000">
      <header className="flex flex-col md:flex-row md:items-end justify-between border-b pb-12 border-white/5 gap-8">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-white tracking-tight uppercase">Analytical Reports</h1>
          <p className="text-zinc-500 font-medium">Monitoring sovereign platform throughput and performance metrics.</p>
        </div>
        <div className="flex gap-4">
           <Button variant="outline" className="h-16 px-10 rounded-[1.5rem] bg-zinc-dark border-white/5 text-zinc-400 font-bold flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              This Month
           </Button>
           <Button variant="primary" className="h-16 px-10 rounded-[1.5rem] font-bold flex items-center gap-2 shadow-2xl">
              <TrendingUp className="h-5 w-5" />
              Live Analytics
           </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
         <div className="p-12 rounded-[3.5rem] bg-zinc-dark border border-white/5 relative overflow-hidden group">
            <h4 className="text-sm font-black uppercase text-zinc-500 tracking-[0.2em] mb-8">System Throughput</h4>
            <div className="h-64 flex items-end justify-between gap-2">
               {[40, 70, 45, 90, 65, 85, 50, 100, 75, 95, 60].map((h, i) => (
                 <div key={i} className="flex-1 bg-brand-blue/10 rounded-t-lg transition-all group-hover:bg-brand-blue group-hover:scale-y-[1.05]" style={{ height: `${h}%` }} />
               ))}
            </div>
            <div className="absolute top-12 right-12 h-14 w-14 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
               <BarChart3 className="h-8 w-8" />
            </div>
         </div>

         <div className="p-12 rounded-[3.5rem] bg-zinc-dark border border-white/5 space-y-8">
            <header className="flex items-center justify-between">
               <h4 className="text-sm font-black uppercase text-zinc-500 tracking-[0.2em]">Available Downloads</h4>
               <Filter className="h-5 w-5 text-zinc-600 cursor-pointer hover:text-white transition-colors" />
            </header>
            
            <div className="space-y-4">
               {reports.map((report, i) => (
                 <div key={i} className="p-8 rounded-[2rem] bg-zinc-darker border border-white/5 flex items-center justify-between group hover:border-brand-blue transition-colors cursor-pointer shadow-xl">
                    <div className="space-y-1">
                       <p className="text-sm font-black text-white">{report.name}</p>
                       <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest">{report.type} · {report.date} · {report.size}</p>
                    </div>
                    <div className="h-10 w-10 flex items-center justify-center text-zinc-500 group-hover:text-brand-blue transition-colors">
                       <Download className="h-5 w-5" />
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}

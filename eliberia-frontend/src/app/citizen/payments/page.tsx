import { CreditCard, DollarSign, Clock, CheckCircle2, AlertCircle, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";

const payments = [
  { id: "PAY-9921", service: "Passport Application", amount: "$100.00", date: "Apr 2, 2025", method: "MoMo", status: "completed" },
  { id: "PAY-9874", service: "Birth Certificate", amount: "$25.00", date: "Mar 28, 2025", method: "Credit Card", status: "completed" },
];

export default function PaymentsPage() {
  return (
    <div className="max-w-6xl space-y-12 animate-in fade-in duration-1000">
      <header className="space-y-1">
        <h1 className="text-3xl font-bold text-white tracking-tight">Payment History</h1>
        <p className="text-zinc-500 font-medium">Manage and track your digital service transactions.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="p-8 rounded-[2.5rem] bg-brand-blue text-white shadow-2xl relative overflow-hidden group">
            <div className="relative z-10 space-y-6">
               <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-blue-200">
                  <DollarSign className="h-4 w-4" />
                  Total Spent (2025)
               </div>
               <h2 className="text-6xl font-black tracking-tighter">$125.00</h2>
               <p className="text-sm font-medium text-blue-100/70">Across 2 successful service applications.</p>
            </div>
            <CreditCard className="absolute top-0 right-0 p-12 h-64 w-64 opacity-10 group-hover:opacity-20 transition-opacity" />
         </div>

         <div className="p-8 rounded-[2.5rem] bg-zinc-dark border border-white/5 flex items-center gap-6">
            <div className="h-20 w-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-500">
               <CheckCircle2 className="h-10 w-10" />
            </div>
            <div>
               <h4 className="text-xl font-bold text-white">Secure Payments</h4>
               <p className="text-zinc-500 text-sm font-medium leading-relaxed">All transactions are processed through the National Secure Payment Gateway.</p>
            </div>
         </div>
      </div>

      <div className="bg-zinc-dark rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden">
        <div className="p-8 border-b border-white/5">
           <h3 className="text-xl font-bold text-white tracking-tight">Transaction Logs</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
             <thead className="bg-white/5">
                <tr className="text-[10px] uppercase font-black text-zinc-500 tracking-[0.2em]">
                   <th className="px-8 py-4">Transaction ID</th>
                   <th className="px-8 py-4">Service</th>
                   <th className="px-8 py-4">Amount</th>
                   <th className="px-8 py-4">Date</th>
                   <th className="px-8 py-4 text-right">Receipt</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-white/5">
                {payments.map((pay, i) => (
                   <tr key={i} className="group hover:bg-white/5 transition-colors">
                      <td className="px-8 py-6 text-sm font-bold text-zinc-400">{pay.id}</td>
                      <td className="px-8 py-6 text-sm font-bold text-white">
                         <div className="flex flex-col">
                            <span>{pay.service}</span>
                            <span className="text-[10px] text-zinc-500 uppercase tracking-widest">{pay.method}</span>
                         </div>
                      </td>
                      <td className="px-8 py-6 text-sm font-black text-white">{pay.amount}</td>
                      <td className="px-8 py-6 text-sm font-medium text-zinc-400">{pay.date}</td>
                      <td className="px-8 py-6 text-right">
                         <Button variant="outline" size="sm" className="border-white/10 text-zinc-400 hover:text-white rounded-xl h-10 px-6 flex items-center gap-2 ml-auto">
                            <Download className="h-4 w-4" />
                            PDF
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

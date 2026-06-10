'use client';

import { useFormContext } from "react-hook-form";
import { Smartphone, CreditCard, Landmark, Store, ShieldCheck, DollarSign, Clock, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/Input";

const paymentMethods = [
  { id: "momo", label: "Mobile Money (MTN, Orange)", icon: Smartphone },
  { id: "bank", label: "Bank Transfer", icon: Landmark },
  { id: "card", label: "Visa / Mastercard", icon: CreditCard },
  { id: "agent", label: "Agent Center", icon: Store }
];

export function PaymentStep() {
  const { setValue, watch, register } = useFormContext();
  const selectedMethod = watch("payment_method");

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom duration-500 pb-16">
      {/* Order Summary Card */}
      <div className="bg-zinc-dark rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden p-10 space-y-8">
         <div className="flex items-center justify-between border-b border-white/5 pb-6">
            <h3 className="text-xl font-bold text-white tracking-tight">Complete your payment</h3>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-500">
               <ShieldCheck className="h-4 w-4 text-green-500" />
               SSL Secured
            </div>
         </div>

         <div className="space-y-4">
            <div className="flex justify-between text-sm font-medium">
               <span className="text-zinc-500 italic">Order summary</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-zinc-400">
               <span>Passport Application</span>
               <span>$40.00</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-zinc-400 pb-6">
               <span>Processing fee</span>
               <span>$5.00</span>
            </div>
            
            <div className="flex justify-between items-center bg-white/5 p-6 rounded-2xl">
               <div className="space-y-1">
                  <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest">Reference</p>
                  <p className="text-xs text-brand-blue font-black tracking-tight">ELB-28241</p>
               </div>
               <div className="text-right">
                  <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-1">Total Amount</p>
                  <h4 className="text-3xl font-black text-white tracking-tight">$45.00 USD</h4>
               </div>
            </div>
         </div>
      </div>

      {/* Payment Selection */}
      <div className="space-y-6">
         <p className="text-sm font-bold text-zinc-400 pl-2">Select payment method</p>
         <div className="grid grid-cols-2 gap-4">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => setValue("payment_method", method.id)}
                className={cn(
                  "p-8 rounded-[2rem] border transition-all flex flex-col items-center gap-4 group hover:scale-[1.02]",
                  selectedMethod === method.id 
                    ? "bg-brand-blue-light/5 border-brand-blue/30 shadow-xl shadow-brand-blue/10 scale-[1.02]" 
                    : "bg-zinc-dark border-white/5 text-zinc-400 hover:border-white/10"
                )}
              >
                <method.icon className={cn(
                  "h-8 w-8 transition-colors",
                  selectedMethod === method.id ? "text-brand-blue" : "text-zinc-600 group-hover:text-zinc-300"
                )} />
                <span className={cn(
                  "text-xs font-bold transition-colors text-center leading-relaxed",
                  selectedMethod === method.id ? "text-brand-blue" : "text-zinc-500 group-hover:text-white"
                )}>{method.label}</span>
              </button>
            ))}
         </div>
      </div>

      {/* Dynamic Method Form */}
      {selectedMethod === 'momo' && (
        <div className="space-y-6 animate-in zoom-in-95 duration-500">
           <div className="bg-zinc-dark p-10 rounded-[2.5rem] border border-white/5 space-y-8 shadow-xl">
              <h4 className="text-sm font-black uppercase text-zinc-400 tracking-widest pl-2">Mobile money details</h4>
              <Input label="Phone number" placeholder="+231 770 000 000" className="h-16 bg-zinc-darker rounded-[1.5rem] font-bold text-lg" {...register("phone_payment")} />
              
              <div className="p-6 bg-brand-blue-light/5 rounded-2xl border border-brand-blue/10 flex items-start gap-4">
                 <Info className="h-6 w-6 text-brand-blue flex-shrink-0 mt-0.5" />
                 <p className="text-sm font-medium text-brand-blue/80 leading-relaxed">You will receive a payment prompt on your phone. Confirm using your PIN to complete the registration.</p>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}

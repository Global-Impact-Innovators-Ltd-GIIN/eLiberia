'use client';

import { useFormContext } from "react-hook-form";
import { CheckCircle2, AlertCircle, FileText, User, Mail, Phone, MapPin } from "lucide-react";

export function ReviewStep() {
  const { getValues } = useFormContext();
  const values = getValues();

  const dataBlocks = [
    { label: "Full Name", value: values.full_name, icon: User },
    { label: "Email Address", value: values.email, icon: Mail },
    { label: "Phone Number", value: values.phone, icon: Phone },
    { label: "National ID", value: values.national_id, icon: AlertCircle },
    { label: "Residential Address", value: values.address, icon: MapPin },
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {dataBlocks.map((block, i) => (
          <div key={i} className="flex gap-4 p-5 rounded-2xl border border-zinc-100 bg-white shadow-sm dark:bg-zinc-950/20 dark:border-zinc-800 hover:border-brand-blue transition-colors">
            <div className="mt-1 flex-shrink-0 rounded-xl bg-brand-blue-light p-2.5 text-brand-blue dark:bg-blue-900/30 dark:text-blue-400">
              <block.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1">{block.label}</p>
              <p className="text-sm font-bold text-zinc-900 dark:text-zinc-50 leading-relaxed break-words">{block.value || "Not provided"}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <FileText className="text-brand-blue" />
          Attached Documents
        </h3>
        <div className="flex flex-wrap gap-3">
          {values.documents?.map((doc: any, i: number) => (
            <div key={i} className="px-4 py-2 rounded-full bg-zinc-100 border border-zinc-200 flex items-center gap-2 text-sm font-medium text-zinc-600 dark:bg-black dark:border-zinc-800 dark:text-zinc-400 transition-colors hover:border-brand-blue">
              <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
              {doc.name}
            </div>
          ))}
          {(!values.documents || values.documents.length === 0) && (
            <p className="text-sm text-zinc-500 italic">No documents attached.</p>
          )}
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-amber-50/50 border border-amber-200 dark:bg-amber-950/20 dark:border-amber-900/40">
        <div className="flex items-start gap-4">
          <AlertCircle className="h-6 w-6 text-amber-500 flex-shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-amber-900 dark:text-amber-400 mb-1">Final Confirmation</h4>
            <p className="text-xs text-amber-800/80 dark:text-amber-400/80 leading-relaxed font-medium">
              By clicking "Proceed to Payment", you certify that all the information provided above is true and accurate. Submitting false information is a serious offense and may lead to legal action and the immediate rejection of your application.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

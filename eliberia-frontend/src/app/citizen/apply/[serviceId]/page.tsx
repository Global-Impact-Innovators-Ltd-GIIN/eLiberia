'use client';

import { ApplicationFormWizard } from "@/components/forms/ApplicationFormWizard";
import { useParams } from "next/navigation";

export default function ApplyPage() {
  const params = useParams();
  const serviceId = params.serviceId as string;

  return (
    <div className="flex-1 bg-zinc-50 dark:bg-black min-h-screen">
      <div className="container mx-auto px-6 max-w-5xl py-12">
        <div className="bg-white dark:bg-zinc-950/50 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl overflow-hidden mt-8">
          <ApplicationFormWizard serviceId={serviceId} />
        </div>
        
        <footer className="mt-12 text-center text-xs text-zinc-400 font-medium pb-24">
          eLiberia — Secure National Service Portal. All applications are processing manually by authorized government officers. 
          Please allow for the estimated processing time after successful payment.
        </footer>
      </div>
    </div>
  );
}

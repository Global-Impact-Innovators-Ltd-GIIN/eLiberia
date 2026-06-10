'use client';

import { Application } from "@/types/application";
import Link from "next/link";
import { format } from "date-fns";
import { StatusBadge } from "@/components/ui/Badge";
import { ChevronRight, FileSearch } from "lucide-react";

interface ApplicationRowProps {
  application: Application;
}

export function ApplicationRow({ application }: ApplicationRowProps) {
  return (
    <Link 
      href={`/applications/${application.id}`}
      className="group flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl border border-zinc-100 bg-white shadow-sm transition-all hover:border-brand-blue hover:shadow-md dark:bg-zinc-900/50 dark:border-zinc-800 gap-4"
    >
      <div className="flex items-center gap-4">
        <div className="rounded-xl bg-brand-blue-light p-3 text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white dark:bg-blue-900/30 dark:text-blue-400">
          <FileSearch className="h-5 w-5" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-sm font-black text-zinc-900 dark:text-zinc-50">{application.service_name}</h4>
            <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-tighter">REF: {application.reference_no}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-zinc-500 font-medium">
             <span>{application.ministry_name}</span>
             <span className="h-1 w-1 bg-zinc-300 rounded-full" />
             <span>Applied: {format(new Date(application.submitted_at), "MMM d, yyyy")}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-6">
        <StatusBadge status={application.status} />
        <ChevronRight className="h-5 w-5 text-zinc-300 group-hover:text-brand-blue transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

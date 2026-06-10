'use client';

import { useApplications } from "@/hooks/useApplications";
import { ApplicationRow } from "@/components/features/applications/ApplicationRow";
import { Loader2, Inbox, ArrowLeft, FileSearch } from "lucide-react";
import Link from "next/link";

export default function ApplicationsPage() {
  const { data: applications, isLoading, isError } = useApplications();

  return (
    <div className="container mx-auto px-6 py-12 max-w-5xl">
       <div className="flex flex-col md:flex-row md:items-end justify-between border-b pb-8 border-zinc-100 dark:border-zinc-800 gap-6">
        <div className="space-y-4">
          <Link href="/dashboard" className="text-sm font-bold text-zinc-500 hover:text-brand-blue flex items-center gap-1 transition-colors group">
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Dashboard
          </Link>
          <h1 className="text-4xl font-black tracking-tight text-brand-blue dark:text-blue-400">
            My Applications
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 font-light max-w-lg">
            Track and manage your digital government service requests. All updates are logged here in real-time.
          </p>
        </div>
        
        <div className="p-4 px-6 rounded-3xl bg-zinc-50 border border-zinc-100 dark:bg-zinc-950 dark:border-zinc-800">
          <div className="text-xs font-black uppercase text-zinc-400 tracking-widest mb-1">Total Requests</div>
          <div className="text-3xl font-black text-brand-blue">{applications?.length || 0}</div>
        </div>
      </div>

      <div className="mt-12 space-y-6">
        {isLoading ? (
          <div className="flex flex-col items-center gap-4 py-32">
            <Loader2 className="h-10 w-10 animate-spin text-brand-blue" />
            <p className="text-zinc-500 font-black uppercase tracking-widest text-xs">Loading requests...</p>
          </div>
        ) : isError ? (
          <div className="p-8 text-center text-red-500 bg-red-50 dark:bg-red-950/20 rounded-3xl border border-red-100 dark:border-red-900/30 font-bold">
            Failed to load your applications. Please try again.
          </div>
        ) : applications?.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center space-y-4 bg-white/50 backdrop-blur-sm rounded-3xl border-2 border-dashed border-zinc-100 dark:bg-black/50 dark:border-zinc-800">
            <div className="rounded-full bg-zinc-100 p-6 text-zinc-300 dark:bg-zinc-900">
              <Inbox className="h-12 w-12" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold">No applications found</h3>
              <p className="text-zinc-500 max-w-xs mx-auto text-sm font-medium">You haven't submitted any service requests yet. Explore the service catalog to get started.</p>
            </div>
            <Link href="/services" className="px-6 py-2 rounded-full bg-brand-blue text-white text-sm font-bold shadow-lg shadow-blue-500/20 hover:scale-[1.05] active:scale-95 transition-all">
              Browse Services
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 animate-in slide-in-from-bottom duration-700">
            {applications?.map((app) => (
              <ApplicationRow key={app.id} application={app} />
            ))}
          </div>
        )}
      </div>

      <footer className="mt-16 p-8 rounded-3xl bg-brand-blue text-white overflow-hidden relative group">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <h4 className="text-xl font-black tracking-tight">Need assistance?</h4>
            <p className="text-sm text-blue-100/80 font-medium">Our support agents are available 24/7 to help with your application.</p>
          </div>
          <Link href="/help" className="px-8 py-3 rounded-full bg-white text-brand-blue font-black text-sm text-center shadow-xl hover:scale-[1.05] active:scale-95 transition-all">
            Contact Support
          </Link>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10 blur-2xl group-hover:opacity-20 transition-opacity">
          <FileSearch className="h-48 w-48" />
        </div>
      </footer>
    </div>
  );
}

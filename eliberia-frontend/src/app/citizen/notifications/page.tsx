'use client';

import { useNotifications } from "@/hooks/useCitizen";
import { Bell, Info, AlertTriangle, CheckCircle, Clock, Loader2, Inbox } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

export default function NotificationsPage() {
  const { data: notifications, isLoading, isError } = useNotifications();

  return (
    <div className="max-w-4xl space-y-12 animate-in fade-in duration-1000">
      <header className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-white tracking-tight">System Alerts</h1>
          <p className="text-zinc-500 font-medium">Real-time infrastructure updates and system health.</p>
        </div>
        <div className="h-12 w-12 rounded-full bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue">
          <Bell className="h-6 w-6" />
        </div>
      </header>

      <div className="space-y-4">
        {isLoading ? (
          <div className="flex flex-col items-center gap-4 py-32">
             <Loader2 className="h-8 w-8 animate-spin text-brand-blue" />
             <p className="text-xs font-black uppercase text-zinc-500 tracking-widest">Hydrating data feed...</p>
          </div>
        ) : isError ? (
          <div className="p-8 text-center text-red-500 bg-red-50/10 rounded-2xl border border-red-500/20 font-bold">
            Failed to sync with real-time notification engine.
          </div>
        ) : notifications?.length === 0 ? (
          <div className="p-20 text-center rounded-[3rem] bg-zinc-dark/50 border-2 border-dashed border-white/5 space-y-4">
             <Inbox className="h-12 w-12 mx-auto text-zinc-700" />
             <p className="text-zinc-500 font-medium tracking-tight">No notifications available at this time.</p>
          </div>
        ) : (
          notifications?.map((notif, i) => (
            <div key={notif.id} className="group p-8 rounded-[2rem] bg-zinc-dark border border-white/5 shadow-xl hover:border-brand-blue/50 transition-all cursor-default">
              <div className="flex gap-6">
                <div className={cn(
                  "h-12 w-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110",
                  notif.type === "success" ? "bg-green-500/10 text-green-500" :
                  notif.type === "warning" ? "bg-amber-500/10 text-amber-500" :
                  "bg-blue-500/10 text-blue-500"
                )}>
                  {notif.type === "success" ? <CheckCircle className="h-6 w-6" /> :
                   notif.type === "warning" ? <AlertTriangle className="h-6 w-6" /> :
                   <Info className="h-6 w-6" />}
                </div>
                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between">
                     <h4 className="text-lg font-bold text-white tracking-tight">{notif.title}</h4>
                     <span className="flex items-center gap-1.5 text-xs font-black text-zinc-500/80 uppercase tracking-widest">
                       <Clock className="h-3 w-3" />
                       {formatDistanceToNow(new Date(notif.created_at), { addSuffix: true })}
                     </span>
                  </div>
                  <p className="text-zinc-400 font-medium leading-relaxed max-w-2xl">{notif.message}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-10 rounded-[3rem] border-2 border-dashed border-white/5 flex flex-col items-center text-center space-y-4">
         <div className="h-14 w-14 rounded-full bg-zinc-darker flex items-center justify-center text-zinc-600">
            <Bell className="h-8 w-8 opacity-20" />
         </div>
         <p className="text-zinc-500 font-medium text-sm">Synchronized with eLiberia Notification Infrastructure.</p>
      </div>
    </div>
  );
}

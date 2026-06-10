'use client';

import { ApplicationStatus } from "@/types/application";
import { cn } from "@/lib/utils";

interface BadgeProps {
  status: ApplicationStatus;
  className?: string;
}

const statusConfig: Record<ApplicationStatus, { label: string; classes: string }> = {
  draft: { label: "Draft", classes: "bg-status-draft text-white" },
  submitted: { label: "Submitted", classes: "bg-status-submitted text-white" },
  under_review: { label: "Under Review", classes: "bg-status-review text-white" },
  pending_docs: { label: "Pending Docs", classes: "bg-status-review animate-pulse text-white" },
  approved: { label: "Approved", classes: "bg-status-approved text-white" },
  rejected: { label: "Rejected", classes: "bg-status-rejected text-white" },
  completed: { label: "Completed", classes: "bg-status-completed text-white" },
};

export function StatusBadge({ status, className }: BadgeProps) {
  const config = statusConfig[status] || statusConfig.draft;

  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-widest",
      config.classes,
      className
    )}>
      {config.label}
    </span>
  );
}

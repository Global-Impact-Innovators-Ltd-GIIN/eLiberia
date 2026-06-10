'use client';

import { Service } from "@/types/service";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Clock, Tag } from "lucide-react";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="flex flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-4 flex items-start justify-between">
        <div className="rounded-lg bg-brand-blue-light p-2 text-brand-blue dark:bg-blue-900/30 dark:text-blue-400">
          <Tag className="h-5 w-5" />
        </div>
        <span className="text-sm font-semibold text-brand-blue dark:text-blue-400">
          ${service.fee.toFixed(2)}
        </span>
      </div>
      
      <h3 className="mb-2 text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        {service.service_name}
      </h3>
      <p className="mb-6 flex-1 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
        {service.description}
      </p>

      <div className="mb-6 flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-500">
        <div className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {service.estimated_days} Days (Est.)
        </div>
        <div className="flex items-center gap-1 capitalize">
          <Tag className="h-3.5 w-3.5" />
          {service.category.toLowerCase()}
        </div>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" size="sm" className="flex-1" asChild>
          <Link href={`/services/${service.id}`}>Details</Link>
        </Button>
        <Button variant="primary" size="sm" className="flex-1" asChild>
          <Link href={`/apply/${service.id}`}>Apply Now</Link>
        </Button>
      </div>
    </div>
  );
}

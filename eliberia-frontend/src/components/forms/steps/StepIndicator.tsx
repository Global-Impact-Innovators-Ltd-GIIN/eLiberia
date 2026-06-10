import React from "react";
import { cn } from "@/lib/utils";

interface StepIndicatorProps {
  steps: string[];
  currentStep: number;
}

export function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <div className="mb-12">
      <div className="flex items-center justify-between">
        {steps.map((step, i) => (
          <React.Fragment key={i}>
            {/* Step Circle */}
            <div className="flex flex-col items-center gap-3 relative z-10">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-bold transition-all duration-300",
                  i === currentStep
                    ? "border-brand-blue bg-brand-blue text-white ring-4 ring-brand-blue/20"
                    : i < currentStep
                    ? "border-green-500 bg-green-500 text-white"
                    : "border-zinc-200 bg-white text-zinc-400 dark:border-zinc-800 dark:bg-zinc-950"
                )}
              >
                {i < currentStep ? (
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <span
                className={cn(
                  "text-xs font-semibold uppercase tracking-wider transition-colors",
                  i <= currentStep ? "text-zinc-900 dark:text-zinc-50" : "text-zinc-400"
                )}
              >
                {step}
              </span>
            </div>

            {/* Connecting Line */}
            {i < steps.length - 1 && (
              <div className="h-[2px] flex-1 bg-zinc-200 dark:bg-zinc-800 mx-4 -mt-8 relative overflow-hidden">
                <div
                  className={cn(
                    "absolute inset-0 bg-brand-blue transition-transform duration-500 origin-left",
                    i < currentStep ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useFormContext } from "react-hook-form";
import { Upload, CheckCircle2, FileText, Paperclip, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const requiredDocs = [
  { id: "national_id", label: "National ID (front & back)", secondary: "JPG, PNG, PDF · Max 5MB" },
  { id: "photo", label: "Passport photo (recent, colour)", secondary: "JPG, PNG, PDF · Max 5MB" },
  { id: "residency", label: "Proof of address", secondary: "Utility bill, bank statement, or residency letter", optional: true }
];

export function DocumentUploadStep() {
  const { setValue, watch } = useFormContext();
  const uploadedFiles = watch("documents") || {};

  const handleUpload = (id: string, file: File) => {
    const updated = { ...uploadedFiles, [id]: { name: file.name, size: (file.size / (1024 * 1024)).toFixed(1) + " MB" } };
    setValue("documents", updated);
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom duration-500 pb-12">
      <div className="space-y-1">
        <h3 className="text-xl font-bold text-white tracking-tight">Upload required documents</h3>
        <p className="text-zinc-500 text-sm font-medium">Please ensure all documents are clear and legible.</p>
      </div>

      <div className="space-y-12">
        {requiredDocs.map((doc) => {
          const isUploaded = !!uploadedFiles[doc.id];
          return (
            <div key={doc.id} className="space-y-4">
              <label className="text-sm font-bold text-zinc-400">
                {doc.label} {!doc.optional && <span className="text-red-500">*</span>}
              </label>
              
              <div 
                className={cn(
                  "relative h-44 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer",
                  isUploaded 
                    ? "border-green-500/30 bg-green-500/5 shadow-xl shadow-green-500/5" 
                    : "border-white/5 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]"
                )}
              >
                <input 
                  type="file" 
                  className="absolute inset-0 opacity-0 cursor-pointer" 
                  onChange={(e) => e.target.files?.[0] && handleUpload(doc.id, e.target.files[0])}
                />
                
                {isUploaded ? (
                  <div className="flex flex-col items-center gap-3 animate-in zoom-in duration-500">
                     <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center text-zinc-900">
                        <CheckCircle2 className="h-6 w-6" />
                     </div>
                     <div className="text-center">
                        <p className="text-sm font-bold text-white">{uploadedFiles[doc.id].name} uploaded</p>
                        <p className="text-xs text-zinc-500 font-medium">{uploadedFiles[doc.id].size} · Click to replace</p>
                     </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-4">
                    <Paperclip className="h-8 w-8 text-zinc-500 group-hover:text-white transition-colors" />
                    <div className="text-center space-y-1">
                      <p className="text-sm font-bold text-zinc-400 group-hover:text-white transition-colors">Drag & drop or click to upload</p>
                      <p className="text-[10px] uppercase font-black tracking-widest text-zinc-600">{doc.secondary}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

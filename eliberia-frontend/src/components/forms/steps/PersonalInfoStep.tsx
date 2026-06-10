'use client';

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { User, Phone, MapPin } from "lucide-react";

export function PersonalInfoStep() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Full Name"
          placeholder="Enter your full legal name"
          error={errors.full_name?.message as string}
          {...register("full_name")}
        />
        <Input
          label="Email Address"
          type="email"
          placeholder="your@email.com"
          error={errors.email?.message as string}
          {...register("email")}
        />
        <Input
          label="Phone Number"
          placeholder="+231 88 000 000"
          error={errors.phone?.message as string}
          {...register("phone")}
        />
        <Input
          label="National ID Number"
          placeholder="LIB-XXXXXX"
          error={errors.national_id?.message as string}
          {...register("national_id")}
        />
      </div>

      <div className="space-y-4">
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Residential Address
        </label>
        <textarea
          className="w-full h-32 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-800 dark:bg-black dark:text-zinc-50 dark:focus:ring-blue-600"
          placeholder="Street, District, County"
          {...register("address")}
        />
        {errors.address && (
          <span className="text-xs text-red-500">{errors.address.message as string}</span>
        )}
      </div>
    </div>
  );
}

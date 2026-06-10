'use client';

import { X, Save, Camera } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuthStore } from "@/stores/authStore";
import { useState } from "react";
import toast from "react-hot-toast";

export function EditProfileModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);

  if (!isOpen || !user) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    toast.success("Profile updated successfully");
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-0">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-xl bg-zinc-dark rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden animate-in zoom-in duration-300">
        <header className="p-8 border-b border-white/5 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white tracking-tight">Edit Profile</h2>
            <button onClick={onClose} className="p-2 text-zinc-500 hover:text-white transition-colors">
                <X className="h-6 w-6" />
            </button>
        </header>

        <form onSubmit={handleSave} className="p-10 space-y-8">
            <div className="flex justify-center">
                <div className="relative group cursor-pointer">
                    <div className="h-24 w-24 rounded-full bg-brand-blue flex items-center justify-center text-zinc-900 text-3xl font-black">
                        {user.full_name[0].toUpperCase()}
                    </div>
                    <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Camera className="h-6 w-6 text-white" />
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                <Input label="Full Name" defaultValue={user.full_name} className="bg-zinc-darker" />
                <Input label="Email" defaultValue={user.email} disabled className="bg-zinc-darker opacity-50" />
                <Input label="Phone Number" placeholder="+231..." className="bg-zinc-darker" />
            </div>

            <div className="pt-6 flex gap-4">
                <Button variant="outline" type="button" onClick={onClose} className="flex-1 rounded-2xl h-14 border-white/5 text-zinc-400 hover:bg-zinc-800">
                    Cancel
                </Button>
                <Button variant="primary" type="submit" disabled={loading} className="flex-1 rounded-2xl h-14 flex items-center justify-center gap-2">
                    {loading ? "Saving..." : <><Save className="h-5 w-5" /> Save Changes</>}
                </Button>
            </div>
        </form>
      </div>
    </div>
  );
}

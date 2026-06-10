import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FileText, Send, Briefcase, CreditCard, ShieldCheck } from "lucide-react";

const quickServices = [
  { name: "Birth Certificate", icon: FileText },
  { name: "Passport", icon: Send },
  { name: "Business Reg.", icon: Briefcase },
  { name: "Police Clearance", icon: ShieldCheck },
];

const steps = [
  { id: 1, name: "Register" },
  { id: 2, name: "Apply" },
  { id: 3, name: "Pay" },
  { id: 4, name: "Track" },
  { id: 5, name: "Receive" },
];

export default function Home() {
  return (
    <div className="flex-1 bg-zinc-darker overflow-x-hidden">
      {/* Hero Section */}
      <section className="bg-brand-blue-dark py-24 lg:py-32 flex flex-col items-center justify-center text-center px-6">
        <div className="max-w-4xl space-y-12">
          {/* Official Badge */}
          <div className="mx-auto w-fit px-6 py-2 rounded-full border border-white/20 bg-white/5 text-blue-100/90 text-xs font-bold tracking-[0.2em] uppercase">
             Republic of Liberia — Official Portal
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
            Access all government <br/>services in one place
          </h1>
          
          <p className="text-xl text-blue-100/70 font-light max-w-2xl mx-auto leading-relaxed">
            Register, apply, pay, and track from anywhere. <br className="hidden sm:block"/>No queues. No agents.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
            <Button 
              className="bg-white text-brand-blue-dark hover:bg-blue-50 px-12 h-14 rounded-xl text-lg font-bold shadow-2xl shadow-blue-900/50" 
              asChild
            >
              <Link href="/login">Get started</Link>
            </Button>
            <Button 
              variant="outline" 
              className="border-white/30 text-white hover:bg-white/10 px-12 h-14 rounded-xl text-lg font-bold"
              asChild
            >
              <Link href="/track">Track application</Link>
            </Button>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 pt-16">
            <div className="space-y-1">
              <h4 className="text-4xl font-bold text-brand-gold">50+</h4>
              <p className="text-blue-100/50 text-xs font-bold uppercase tracking-widest">Services online</p>
            </div>
            <div className="space-y-1 border-y sm:border-y-0 sm:border-x border-white/10 py-6 sm:py-0">
              <h4 className="text-4xl font-bold text-brand-gold">24/7</h4>
              <p className="text-blue-100/50 text-xs font-bold uppercase tracking-widest">Always available</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-4xl font-bold text-brand-gold">5 min</h4>
              <p className="text-blue-100/50 text-xs font-bold uppercase tracking-widest">Average apply time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services Section */}
      <section className="bg-zinc-dark py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl font-bold text-white tracking-tight">Quick services</h2>
            {/* Optional "See more" could go here */}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickServices.map((service, i) => (
              <div 
                key={i} 
                className="flex flex-col items-center justify-center gap-6 p-10 rounded-2xl bg-zinc-darker border border-white/5 transition-all hover:border-brand-blue/50 hover:bg-zinc-950 group cursor-pointer"
              >
                <div className="p-5 rounded-2xl bg-zinc-dark group-hover:bg-brand-blue/10 transition-colors">
                  <service.icon className="h-8 w-8 text-white group-hover:text-brand-blue transition-colors" />
                </div>
                <span className="text-zinc-400 group-hover:text-white transition-colors font-medium">
                  {service.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="bg-zinc-dark py-24 px-6 border-t border-white/5">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold text-white tracking-tight mb-20 text-center sm:text-left">How it works</h2>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-12 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden sm:block absolute top-[28px] left-8 right-8 h-[1px] bg-white/10 z-0" />
            
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center gap-6 relative z-10">
                <div className="h-14 w-14 rounded-full bg-brand-blue flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/20">
                  {step.id}
                </div>
                <span className="text-zinc-400 font-medium text-sm">{step.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-zinc-darker py-12 px-6 border-t border-white/5 text-center">
        <p className="text-zinc-600 text-xs font-bold uppercase tracking-widest">
          eLiberia — Secure National Service Portal © {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

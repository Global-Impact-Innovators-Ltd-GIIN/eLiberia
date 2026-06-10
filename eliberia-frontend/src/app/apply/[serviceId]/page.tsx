'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, ArrowLeft, ArrowRight, Upload, CreditCard, CheckCircle2, User, FileText, ClipboardList } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';
import { UNIVERSAL_APPLICANT_FIELDS, SERVICE_SPECIFIC_SCHEMAS } from '@/lib/forms/schemas';

const STEPS = [
  { id: 'identity', name: 'Applicant Info', icon: User },
  { id: 'service', name: 'Service Details', icon: FileText },
  { id: 'documents', name: 'Document Upload', icon: Upload },
  { id: 'review', name: 'Review & Pay', icon: CreditCard },
];

export default function ApplicationWizard({ params }: { params: Promise<{ serviceId: string }> }) {
  const unwrappedParams = use(params);
  const serviceId = unwrappedParams.serviceId;
  const serviceSchema = SERVICE_SPECIFIC_SCHEMAS[serviceId] || SERVICE_SPECIFIC_SCHEMAS['passport-standard'];
  
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleInputChange = (fieldId: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [fieldId]: value }));
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  return (
    <div className="min-h-screen bg-zinc-darker text-white pb-24 font-sans">
      <nav className="h-24 border-b border-white/5 px-8 flex items-center justify-between sticky top-0 bg-zinc-darker/90 backdrop-blur-xl z-50">
         <div className="flex items-center gap-6">
            <button onClick={() => router.back()} className="p-3 hover:bg-white/5 rounded-xl transition-colors"><ArrowLeft className="h-5 w-5" /></button>
            <div className="h-8 w-[1px] bg-white/10" />
            <div>
               <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Ministry Module Integrated</p>
               <h1 className="text-xl font-black uppercase tracking-tight">{serviceSchema.name}</h1>
            </div>
         </div>
         <div className="flex items-center gap-3 bg-zinc-dark px-4 py-2 rounded-full border border-white/5">
            <ShieldCheck className="h-4 w-4 text-brand-blue" />
            <span className="text-[10px] font-black uppercase tracking-widest">Sovereign Compliance Layer Active</span>
         </div>
      </nav>

      <main className="max-w-6xl mx-auto px-8 pt-12 space-y-12">
         {/* Step Indicator */}
         <div className="flex items-center justify-between relative px-10">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -translate-y-1/2 z-0" />
            {STEPS.map((step, idx) => (
              <div key={step.id} className="relative z-10 flex flex-col items-center gap-4">
                 <div className={`h-16 w-16 rounded-[1.5rem] flex items-center justify-center border-2 transition-all duration-700 ${
                   idx <= currentStep ? 'bg-brand-blue border-brand-blue shadow-[0_0_35px_rgba(0,70,150,0.3)]' : 'bg-zinc-dark border-white/5 text-zinc-600'
                 }`}>
                    <step.icon className={`h-7 w-7 ${idx <= currentStep ? 'text-white' : 'text-zinc-700'}`} />
                 </div>
                 <p className={`text-[10px] font-black uppercase tracking-widest ${idx <= currentStep ? 'text-white' : 'text-zinc-700'}`}>{step.name}</p>
              </div>
            ))}
         </div>

         {/* Dynamic Form Engine Container */}
         <div className="bg-zinc-dark rounded-[3.5rem] border border-white/5 p-16 shadow-2xl animate-in fade-in slide-in-from-bottom duration-700">
             
             {/* Section A: Applicant Information */}
             {currentStep === 0 && (
               <div className="space-y-12">
                  <div className="space-y-3">
                     <h2 className="text-3xl font-black tracking-tight italic uppercase tracking-widest text-brand-blue">Section A</h2>
                     <h3 className="text-2xl font-black">Applicant Identity Registry</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                     {UNIVERSAL_APPLICANT_FIELDS.map((field) => (
                       <div key={field.id} className="space-y-3">
                          <label className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.2em] pl-2">{field.label}</label>
                          <input 
                            type={field.type} 
                            required={field.required}
                            className="w-full h-16 bg-zinc-darker border border-white/5 rounded-2xl px-6 font-bold focus:border-brand-blue/40 focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all text-white" 
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                          />
                       </div>
                     ))}
                  </div>
               </div>
             )}

             {/* Section B: Service Specific Details */}
             {currentStep === 1 && (
                <div className="space-y-12">
                  <div className="space-y-3">
                    <h2 className="text-3xl font-black tracking-tight italic uppercase tracking-widest text-brand-gold">Section B</h2>
                    <h3 className="text-2xl font-black">{serviceSchema.name} Requirements</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {serviceSchema.sections.map((field: any) => (
                      <div key={field.id} className="space-y-3">
                        <label className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.2em] pl-2">{field.label}</label>
                        {field.type === 'select' ? (
                          <select 
                            className="w-full h-16 bg-zinc-darker border border-white/5 rounded-2xl px-6 font-bold focus:border-brand-blue/40 outline-none appearance-none cursor-pointer"
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                          >
                            <option value="">Select Option</option>
                            {field.options.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                          </select>
                        ) : field.type === 'file' ? (
                          <div 
                             className="h-16 bg-zinc-darker border border-dashed border-white/10 rounded-2xl flex items-center px-6 gap-4 group hover:border-brand-blue/50 transition-all cursor-pointer relative overflow-hidden"
                             onClick={() => (document.getElementById(`file-${field.id}`) as HTMLInputElement)?.click()}
                          >
                             <Upload className="h-5 w-5 text-zinc-700 group-hover:text-brand-blue transition-colors" />
                             <span className="text-xs font-bold text-zinc-600 group-hover:text-zinc-400">Upload Required Scan</span>
                             <input id={`file-${field.id}`} type="file" className="hidden" onChange={() => toast.success(`${field.label} staged`)} />
                          </div>
                        ) : (
                          <input 
                            type={field.type} 
                            className="w-full h-16 bg-zinc-darker border border-white/5 rounded-2xl px-6 font-bold focus:border-brand-blue/40 outline-none" 
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
             )}

             {/* Section C: Supporting Documents */}
             {currentStep === 2 && (
                <div className="space-y-12">
                   <div className="space-y-3">
                     <h2 className="text-3xl font-black tracking-tight italic uppercase tracking-widest text-emerald-500">Section C</h2>
                     <h3 className="text-2xl font-black">Digital Verification Attachments</h3>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {[
                        { label: 'Passport-Sized Photo', sub: 'White Background • Max 1MB', type: 'biometric' },
                        { label: 'National ID Card Scan', sub: 'Front & Back • PDF/JPG', type: 'doc' },
                        { label: 'Digital Signature', sub: 'Legal Validation Checksum', type: 'sig' }
                      ].map((doc, idx) => (
                        <div key={idx} className="group p-10 bg-zinc-darker border border-dashed border-white/10 rounded-[2.5rem] hover:border-brand-blue/50 transition-all cursor-pointer">
                           <div className="flex flex-col items-center gap-6">
                              <div className="p-6 bg-zinc-dark border border-white/5 rounded-3xl group-hover:bg-brand-blue/5 transition-colors">
                                 <Upload className="h-10 w-10 text-zinc-700 group-hover:text-brand-blue transition-colors" />
                              </div>
                              <div className="text-center">
                                 <p className="text-lg font-black text-white italic underline underline-offset-8 decoration-zinc-800 decoration-2">{doc.label}</p>
                                 <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 mt-4">{doc.sub}</p>
                              </div>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
             )}

             {/* Section D & E: Review & Payment Integration */}
             {currentStep === 3 && (
                <div className="space-y-12 text-center pt-10">
                   <div className="h-32 w-32 bg-brand-gold/10 rounded-full flex items-center justify-center border-4 border-brand-gold shadow-[0_0_60px_rgba(200,151,58,0.2)] mx-auto">
                      <CreditCard className="h-14 w-14 text-brand-gold" />
                   </div>
                   <div className="space-y-4">
                      <h2 className="text-4xl font-black uppercase tracking-tighter">Authentication Confirmed</h2>
                      <p className="text-zinc-500 font-medium max-w-lg mx-auto">By proceeding, you verify that all data provided adheres to the Republic of Liberia sovereign application guidelines.</p>
                   </div>
                   <div className="bg-zinc-darker p-10 rounded-[2.5rem] border border-white/5 max-w-md mx-auto space-y-6">
                      <div className="flex items-center justify-between font-bold text-zinc-400">
                         <span>Ministry Service Fee</span>
                         <span>$50.00</span>
                      </div>
                      <div className="flex items-center justify-between font-bold text-zinc-400 border-b border-white/5 pb-4">
                         <span>Digital Processing</span>
                         <span>$5.00</span>
                      </div>
                      <div className="flex items-center justify-between font-black text-2xl text-white">
                         <span>TOTAL</span>
                         <span className="text-brand-gold">$55.00</span>
                      </div>
                   </div>
                </div>
             )}
         </div>

         {/* Navigation Container */}
         <div className="flex items-center justify-between">
            <Button variant="outline" onClick={prevStep} disabled={currentStep === 0} className="h-20 px-12 rounded-[1.5rem] border-white/10 hover:bg-white/5 text-zinc-500 font-bold uppercase tracking-widest">Previous</Button>
            {currentStep < STEPS.length - 1 ? (
              <Button onClick={nextStep} className="h-20 px-16 rounded-[1.5rem] bg-brand-blue text-white font-black uppercase tracking-widest shadow-2xl shadow-blue-950/40 relative group overflow-hidden">
                Continue to {STEPS[currentStep + 1].name}
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            ) : (
              <Button onClick={() => router.push('/citizen/applications')} className="h-20 px-16 rounded-[1.5rem] bg-brand-gold text-black font-black uppercase tracking-widest shadow-2xl shadow-gold-950/40">
                Authorize Sovereign Payment
              </Button>
            )}
         </div>
      </main>
    </div>
  );
}

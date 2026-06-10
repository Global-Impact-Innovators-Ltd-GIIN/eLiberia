'use client';

import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { StepIndicator } from './steps/StepIndicator';
import { PersonalInfoStep } from './steps/PersonalInfoStep';
import { DocumentUploadStep } from './steps/DocumentUploadStep';
import { ReviewStep } from './steps/ReviewStep';
import { PaymentStep } from './steps/PaymentStep';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const applicationSchema = z.object({
  full_name: z.string().min(3, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  national_id: z.string().min(6, "National ID is required"),
  address: z.string().min(10, "Full address is required"),
  documents: z.array(z.any()).min(1, "At least one document is required"),
  payment_method: z.string().min(1, "Please select a payment method"),
});

type ApplicationFormValues = z.infer<typeof applicationSchema>;

const STEPS = ['Personal Info', 'Documents', 'Review', 'Payment'];

export function ApplicationFormWizard({ serviceId }: { serviceId: string }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const methods = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    mode: 'onChange',
    defaultValues: {
      documents: [],
      payment_method: '',
    }
  });

  const { handleSubmit, trigger, getValues } = methods;

  const next = async () => {
    const fieldsByStep: (keyof ApplicationFormValues)[][] = [
      ['full_name', 'email', 'phone', 'national_id', 'address'],
      ['documents'],
      [], // Review step doesn't have unique input fields to validate
      ['payment_method']
    ];

    const fieldsToValidate = fieldsByStep[currentStep];
    const isValid = fieldsToValidate.length > 0 
      ? await trigger(fieldsToValidate)
      : true;

    if (isValid) {
      if (currentStep < STEPS.length - 1) {
        setCurrentStep(prev => prev + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        handleSubmit(onSubmit)();
      }
    } else {
      toast.error("Please fill in all required fields correctly.");
    }
  };

  const onSubmit = async (data: ApplicationFormValues) => {
    setIsSubmitting(true);
    try {
      // Mock API Submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log("Submitting application for service:", serviceId, data);
      setIsSuccess(true);
      toast.success("Application submitted successfully!");
    } catch (error) {
      toast.error("Failed to submit application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-6 animate-in zoom-in duration-500">
        <div className="rounded-full bg-green-100 p-6 text-green-600 dark:bg-green-900/30">
          <CheckCircle2 className="h-16 w-16" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-extrabold tracking-tight">Application Submitted</h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
            Your application for service #{serviceId} has been securely received. 
            You can track its status in your dashboard.
          </p>
        </div>
        <Button variant="primary" size="lg" asChild>
           <a href="/dashboard">Back to Dashboard</a>
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-6">
      <header className="mb-12">
        <h1 className="text-3xl font-extrabold tracking-tighter text-zinc-900 dark:text-zinc-50 flex items-center gap-3">
           New Application Process
        </h1>
        <p className="mt-2 text-zinc-500 font-medium">Service ID: #{serviceId} — Secure Digital Registration</p>
      </header>

      <StepIndicator steps={STEPS} currentStep={currentStep} />

      <FormProvider {...methods}>
        <form className="min-h-[400px]">
          {currentStep === 0 && <PersonalInfoStep />}
          {currentStep === 1 && <DocumentUploadStep />}
          {currentStep === 2 && <ReviewStep />}
          {currentStep === 3 && <PaymentStep />}
        </form>
      </FormProvider>

      <div className="mt-16 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800 pt-8">
        <Button
          variant="outline"
          onClick={() => currentStep > 0 && setCurrentStep(prev => prev - 1)}
          disabled={currentStep === 0 || isSubmitting}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous Step
        </Button>

        <Button
          variant="primary"
          onClick={next}
          disabled={isSubmitting}
          className="flex items-center gap-2 min-w-[140px]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : currentStep === STEPS.length - 1 ? (
            'Complete Application'
          ) : (
            <>
              Next Step
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

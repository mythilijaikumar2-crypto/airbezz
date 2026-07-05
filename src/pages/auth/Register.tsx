import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, User, FileText, ArrowRight, ArrowLeft, UploadCloud, CheckCircle } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  companyName: z.string().min(2, 'Company name is required'),
  taxId: z.string().min(5, 'Tax identification number / EIN / GSTIN is required'),
  licenseFile: z.any().optional(),
});

type RegisterSchema = z.infer<typeof registerSchema>;

export const Register: React.FC = () => {
  const { signup, isLoading, error } = useAuthStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [fileUploaded, setFileUploaded] = useState(false);

  const { register, handleSubmit, trigger, formState: { errors } } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const nextStep = async () => {
    let fieldsToValidate: ('name' | 'email' | 'password' | 'companyName' | 'taxId')[] = [];
    if (step === 1) fieldsToValidate = ['name', 'email', 'password'];
    if (step === 2) fieldsToValidate = ['companyName', 'taxId'];

    const isValid = await trigger(fieldsToValidate);
    if (isValid) setStep((s) => s + 1);
  };

  const prevStep = () => {
    setStep((s) => s - 1);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileUploaded(true);
    }
  };

  const onSubmit = async (data: RegisterSchema) => {
    const ok = await signup({
      name: data.name,
      email: data.email,
      companyName: data.companyName,
    });
    if (ok) {
      setStep(4);
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    }
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-3xl font-bold font-heading text-primary-950 tracking-tight leading-none my-0">
          Register Business
        </h1>
        <p className="text-sm text-gray-500 font-medium">
          Create an enterprise shipping profile in seconds
        </p>
      </div>

      {/* Onboarding steps indicator */}
      {step < 4 && (
        <div className="flex justify-between items-center bg-gray-50 p-2 rounded-xl border border-gray-100/50">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`h-7 w-7 rounded-lg flex items-center justify-center text-xs font-bold transition-colors ${
                  step >= s
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {s}
              </div>
              <span className={`text-xs font-bold hidden sm:inline ${step === s ? 'text-primary-900' : 'text-gray-400'}`}>
                {s === 1 ? 'Account' : s === 2 ? 'Company' : 'Compliance'}
              </span>
              {s < 3 && <div className="h-px w-6 bg-gray-200 hidden sm:block" />}
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-xs font-medium text-red-600 border border-red-200">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col gap-4"
            >
              <Input
                {...register('name')}
                label="Full Name"
                placeholder="Full Name"
                error={errors.name?.message}
                leftIcon={<User className="h-4 w-4" />}
              />
              <Input
                {...register('email')}
                label="Corporate Email"
                placeholder="name@company.com"
                type="email"
                error={errors.email?.message}
                leftIcon={<User className="h-4 w-4" />}
              />
              <Input
                {...register('password')}
                label="Access Password"
                placeholder="••••••••"
                type="password"
                error={errors.password?.message}
                leftIcon={<User className="h-4 w-4" />}
              />
              <Button type="button" onClick={nextStep} className="w-full mt-2">
                Continue to Profile <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col gap-4"
            >
              <Input
                {...register('companyName')}
                label="Corporate Legal Entity"
                placeholder="AIRBEZZ EXPRESS PRIVATE LIMITED"
                error={errors.companyName?.message}
                leftIcon={<Building2 className="h-4 w-4" />}
              />
              <Input
                {...register('taxId')}
                label="Tax Identification / EIN / GSTIN"
                placeholder="US-123456789 / 27AAAAA0000A1Z"
                error={errors.taxId?.message}
                leftIcon={<FileText className="h-4 w-4" />}
              />
              <div className="flex gap-3 mt-2">
                <Button type="button" variant="outline" onClick={prevStep} className="flex-1">
                  <ArrowLeft className="h-4 w-4 mr-1" /> Back
                </Button>
                <Button type="button" onClick={nextStep} className="flex-1">
                  Compliance <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-700 tracking-wide uppercase">
                  Business Registration KYC Copy
                </label>
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center bg-gray-50/50 hover:bg-gray-50 transition-colors flex flex-col items-center justify-center relative cursor-pointer group">
                  <input
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    onChange={handleFileUpload}
                  />
                  <UploadCloud className="h-8 w-8 text-gray-400 group-hover:text-primary-600 transition-colors mb-2" />
                  <p className="text-sm font-semibold text-gray-700">Upload business incorporation file</p>
                  <p className="text-xs text-gray-400 mt-1">Accepts PDF, PNG, JPG up to 10MB</p>
                  {fileUploaded && (
                    <div className="mt-4 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center gap-1.5 text-xs font-semibold animate-bounce">
                      <CheckCircle className="h-4 w-4" /> File uploaded successfully
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-3 mt-2">
                <Button type="button" variant="outline" onClick={prevStep} className="flex-1">
                  <ArrowLeft className="h-4 w-4 mr-1" /> Back
                </Button>
                <Button type="submit" isLoading={isLoading} className="flex-1">
                  Complete Setup
                </Button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center text-center py-6"
            >
              <CheckCircle className="h-16 w-16 text-emerald-500 mb-4 animate-pulse" />
              <h2 className="text-2xl font-bold font-heading text-primary-950">Registration Complete</h2>
              <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                Your credentials have been authenticated. Redirecting to your shipping dashboard...
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </form>

      {step < 4 && (
        <div className="text-center text-xs text-gray-400 mt-2 font-medium">
          Already managing shipments?{' '}
          <Link to="/login" className="font-bold text-primary-600 hover:underline">
            Sign In
          </Link>
        </div>
      )}
    </div>
  );
};

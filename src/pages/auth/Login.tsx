import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, LogIn, Sparkles } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});

type LoginSchema = z.infer<typeof loginSchema>;

export const Login: React.FC = () => {
  const { login, isLoading, error } = useAuthStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: searchParams.get('demo') === 'true' ? 'sathish@airbeez.com' : '',
      password: searchParams.get('demo') === 'true' ? 'password123' : '',
    }
  });

  const onSubmit = async (data: LoginSchema) => {
    const ok = await login(data.email, data.password);
    if (ok) {
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center lg:text-left flex flex-col gap-1.5">
        <h1 className="text-3xl font-bold font-heading text-primary-950 tracking-tight leading-none my-0">
          Sign In
        </h1>
        <p className="text-sm text-gray-500 font-medium">
          Access your Airbeez Logistics Dashboard
        </p>
      </div>

      {/* Demo helper */}
      <div className="p-3.5 bg-primary-50/50 border border-primary-100 rounded-xl flex items-start gap-2.5">
        <Sparkles className="h-4.5 w-4.5 text-primary-600 shrink-0 mt-0.5" />
        <div className="text-left">
          <p className="text-xs font-bold text-primary-900">Enterprise Demo Mode Available</p>
          <p className="text-xs text-primary-700/80 mt-0.5">
            Click the "Use Demo Credentials" below or click <Link to="?demo=true" className="font-semibold underline">here</Link> to pre-fill.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {error && (
          <div className="p-3 rounded-lg bg-red-50 text-xs font-medium text-red-600 text-left border border-red-200">
            {error}
          </div>
        )}

        <Input
          {...register('email')}
          label="Email Address"
          placeholder="name@company.com"
          type="email"
          error={errors.email?.message}
          leftIcon={<Mail className="h-4 w-4" />}
        />

        <Input
          {...register('password')}
          label="Password"
          placeholder="••••••••"
          type="password"
          error={errors.password?.message}
          leftIcon={<Lock className="h-4 w-4" />}
        />

        <div className="flex justify-between items-center mt-1 text-xs">
          <label className="flex items-center gap-1.5 text-gray-600 cursor-pointer">
            <input type="checkbox" className="rounded-sm border-gray-300 text-primary-600 focus:ring-primary-500" />
            <span>Remember company</span>
          </label>
          <span className="font-semibold text-primary-600 hover:underline cursor-pointer">
            Forgot password?
          </span>
        </div>

        <Button
          type="submit"
          isLoading={isLoading}
          className="w-full mt-2"
        >
          {success ? 'Authenticating...' : 'Sign In to Portal'}
          {!isLoading && !success && <LogIn className="h-4.5 w-4.5 ml-1" />}
        </Button>
      </form>

      <div className="text-center text-xs text-gray-400 mt-2 font-medium">
        Don't have an enterprise account?{' '}
        <Link to="/register" className="font-bold text-primary-600 hover:underline">
          Register Business
        </Link>
      </div>
    </div>
  );
};

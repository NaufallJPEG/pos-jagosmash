'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Zap, Loader2 } from 'lucide-react';

interface LoginFormData {
  email: string;
  password: string;
}

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async () => {
    setIsLoading(true);
    // Simulate auth delay then redirect
    await new Promise((resolve) => setTimeout(resolve, 800));
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-[12px] shadow-md p-10">
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-9 h-9 rounded-xl bg-[#A3E635] flex items-center justify-center shrink-0">
            <Zap size={18} className="text-[#111111]" strokeWidth={3} />
          </div>
          <div>
            <h1 className="text-[#111827] font-extrabold text-xl leading-none tracking-tight">
              JAGOSMASH
              <span className="text-[#A3E635]">.</span>
            </h1>
            <p className="text-[#6B7280] text-xs tracking-widest font-medium uppercase">
              Sport
            </p>
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-[#6B7280] text-sm mt-4 mb-8">
          Masuk ke sistem manajemen toko
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[#374151] mb-1.5"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="admin@jagosmash.com"
              {...register('email', {
                required: 'Email wajib diisi',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Format email tidak valid',
                },
              })}
              className={`h-10 w-full px-3.5 rounded-lg border text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none transition focus:ring-2 focus:ring-[#111111]/10 ${
                errors.email
                  ? 'border-[#DC2626] focus:border-[#DC2626]'
                  : 'border-[#E5E7EB] focus:border-[#111111]'
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[#374151] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="••••••••"
                {...register('password', {
                  required: 'Password wajib diisi',
                  minLength: {
                    value: 6,
                    message: 'Password minimal 6 karakter',
                  },
                })}
                className={`h-10 w-full pl-3.5 pr-10 rounded-lg border text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none transition focus:ring-2 focus:ring-[#111111]/10 ${
                  errors.password
                    ? 'border-[#DC2626] focus:border-[#DC2626]'
                    : 'border-[#E5E7EB] focus:border-[#111111]'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
                tabIndex={-1}
                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.password.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="mt-2 w-full h-11 bg-[#111111] text-white rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#1f1f1f] active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Memproses...
              </>
            ) : (
              'Masuk'
            )}
          </button>
        </form>

        {/* Tagline */}
        <p className="text-center text-[#9CA3AF] text-xs mt-8 tracking-wide">
          Gear Up. Smash Hard.
        </p>
      </div>
    </div>
  );
}

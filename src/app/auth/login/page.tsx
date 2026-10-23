'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail, AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { getSupabaseBrowserClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { useApp } from '@/context/AppContext';
import AuthAnalyticsIllustration from '@/components/auth/AuthAnalyticsIllustration';

export default function LoginPage() {
  const router = useRouter();
  const { addToast } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const supabase = getSupabaseBrowserClient();
      if (supabase && isSupabaseConfigured()) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        addToast('success', 'Welcome Back!', 'Logged in via Supabase Auth.');
      } else {
        // Fallback local session for seamless local dev & evaluation
        await new Promise((res) => setTimeout(res, 500));
        addToast('success', 'Logged In (Sandbox Mode)', 'Connected to workspace.');
      }
      router.push('/dashboard');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Invalid credentials. Please verify your email and password.';
      setErrorMsg(msg);
      addToast('error', 'Login Failed', msg);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = () => {
    setEmail('demo.creator@trendpost.ai');
    setPassword('demopassword123');
    setTimeout(() => {
      addToast('info', 'Demo Credentials Loaded', 'Logging in as Demo Creator...');
      router.push('/dashboard');
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex flex-col lg:flex-row selection:bg-[#B8F0C8] selection:text-[#183D32]">
      {/* LEFT SIDE — Form Panel (Approx 45%) */}
      <div className="w-full lg:w-[45%] xl:w-[42%] min-h-screen flex flex-col justify-between p-6 sm:p-10 lg:p-12 xl:p-16 bg-[#FAFAF7] border-r border-[#E4EAE6]">
        {/* Top Header Logo */}
        <div>
          <div className="flex justify-center sm:justify-start">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8 transition-transform group-hover:scale-105">
                <rect width="32" height="32" rx="9" fill="#183D32" />
                <circle cx="16" cy="16" r="3.2" fill="#B8F0C8" />
                <circle cx="8" cy="11" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
                <circle cx="24" cy="11" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
                <circle cx="8" cy="21" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
                <circle cx="24" cy="21" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
                <path
                  d="M9.8 12.2L13.8 14.8M22.2 12.2L18.2 14.8M9.8 19.8L13.8 17.2M22.2 19.8L18.2 17.2"
                  stroke="#B8F0C8"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-xl font-bold tracking-tight text-[#183D32]">
                TrendPost <span className="text-[#2F735B]">AI</span>
              </span>
            </Link>
          </div>
        </div>

        {/* Center Main Form */}
        <div className="my-auto py-8 sm:py-10 max-w-md w-full mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#183D32] tracking-tight">
              Log in to TrendPost AI
            </h1>
            <p className="mt-2 text-sm text-[#183D32]/70 leading-relaxed font-normal">
              Welcome back. Continue managing your content everywhere.
            </p>
          </div>

          {/* Error Banner */}
          {errorMsg && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2.5">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-[#183D32] mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#183D32]/45 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#D4DED7] text-sm text-[#183D32] placeholder:text-[#183D32]/40 focus:outline-none focus:border-[#183D32] focus:ring-2 focus:ring-[#B8F0C8] transition shadow-xs"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-[#183D32]">
                  Password
                </label>
                <Link
                  href="/auth/forgot-password"
                  className="text-xs font-medium text-[#183D32]/75 hover:text-[#183D32] underline underline-offset-2 transition"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#183D32]/45 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-white border border-[#D4DED7] text-sm text-[#183D32] placeholder:text-[#183D32]/40 focus:outline-none focus:border-[#183D32] focus:ring-2 focus:ring-[#B8F0C8] transition shadow-xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#183D32]/50 hover:text-[#183D32] transition p-1"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 rounded-xl bg-[#B8F0C8] hover:bg-[#a6e6b8] text-[#183D32] font-semibold text-sm shadow-xs transition duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-[#183D32]/25 border-t-[#183D32] rounded-full animate-spin" />
                  Logging in...
                </span>
              ) : (
                <>
                  Log in
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Access Button */}
          <div className="mt-5 pt-4 border-t border-[#E4EAE6]">
            <button
              type="button"
              onClick={handleQuickDemo}
              className="w-full py-2.5 rounded-xl bg-[#F0F6F2] hover:bg-[#E4EFE8] border border-[#D0E2D6] text-[#183D32] text-xs font-semibold transition flex items-center justify-center gap-2 shadow-xs"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              1-Click Demo Access (Apex Growth Labs)
            </button>
          </div>

          {/* Switch to Signup */}
          <p className="mt-6 text-center text-xs text-[#183D32]/70 font-normal">
            Don&apos;t have an account?{' '}
            <Link
              href="/auth/signup"
              className="font-bold text-[#183D32] hover:underline underline-offset-2"
            >
              Sign up
            </Link>
          </p>
        </div>

        {/* Footer Links */}
        <div className="pt-6 border-t border-[#E4EAE6] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#183D32]/55">
          <span>© 2026 TrendPost AI Inc.</span>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-[#183D32] transition">
              Terms of Service
            </Link>
            <Link href="/" className="hover:text-[#183D32] transition">
              Privacy Policy
            </Link>
            <Link href="/" className="hover:text-[#183D32] transition">
              Security
            </Link>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE — Analytics Illustration Panel (Approx 55%) */}
      <div className="w-full lg:w-[55%] xl:w-[58%] border-t lg:border-t-0 lg:border-l border-[#D9EBDD] bg-[#EDF8F1]">
        <AuthAnalyticsIllustration />
      </div>
    </div>
  );
}

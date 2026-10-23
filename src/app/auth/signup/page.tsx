'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail, User, Building, AlertCircle, ArrowRight, Check } from 'lucide-react';
import { getSupabaseBrowserClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { useApp } from '@/context/AppContext';
import AuthAnalyticsIllustration from '@/components/auth/AuthAnalyticsIllustration';

function SignUpFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialEmail = searchParams ? searchParams.get('email') || '' : '';

  const { addToast, setWorkspace, updateUserProfile } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState(initialEmail);
  const [workspaceName, setWorkspaceName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const isPasswordLongEnough = password.length >= 8;
  const hasNumber = /\d/.test(password);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const supabase = getSupabaseBrowserClient();
      if (supabase && isSupabaseConfigured()) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              workspace_name: workspaceName || `${fullName}'s Workspace`,
            },
          },
        });
        if (error) throw error;
        addToast('success', 'Account Created', 'Verification email sent if configured.');
      }

      // Update local profile and workspace
      updateUserProfile({
        full_name: fullName,
        email: email,
        onboarding_completed: false,
      });

      if (workspaceName) {
        setWorkspace({
          id: `ws-${Date.now()}`,
          name: workspaceName,
          slug: workspaceName.toLowerCase().replace(/[^a-z0-9]/g, '-'),
          owner_id: 'user-demo-01',
          niche: 'General',
          target_country: 'US',
          target_audience: null,
          logo_url: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      }

      addToast('success', 'Welcome to TrendPost AI!', 'Let’s configure your social media workspace.');
      router.push('/onboarding');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Registration failed. Please try again.';
      setErrorMsg(msg);
      addToast('error', 'Registration Error', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#183D32] tracking-tight">
          Create your TrendPost AI account
        </h1>
        <p className="mt-2 text-sm text-[#183D32]/70 leading-relaxed font-normal">
          Start creating and publishing content from one workspace.
        </p>
      </div>

      {/* Error Alert */}
      {errorMsg && (
        <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2.5">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSignUp} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-semibold text-[#183D32] mb-1.5">
            Full name
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#183D32]/45 pointer-events-none" />
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Alex Rivers"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#D4DED7] text-sm text-[#183D32] placeholder:text-[#183D32]/40 focus:outline-none focus:border-[#183D32] focus:ring-2 focus:ring-[#B8F0C8] transition shadow-xs"
            />
          </div>
        </div>

        {/* Workspace Name */}
        <div>
          <label className="block text-xs font-semibold text-[#183D32] mb-1.5">
            Workspace or brand name
          </label>
          <div className="relative">
            <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#183D32]/45 pointer-events-none" />
            <input
              type="text"
              required
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
              placeholder="Apex Growth Labs"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#D4DED7] text-sm text-[#183D32] placeholder:text-[#183D32]/40 focus:outline-none focus:border-[#183D32] focus:ring-2 focus:ring-[#B8F0C8] transition shadow-xs"
            />
          </div>
        </div>

        {/* Email Address */}
        <div>
          <label className="block text-xs font-semibold text-[#183D32] mb-1.5">
            Work email
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#183D32]/45 pointer-events-none" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@apexgrowth.ai"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#D4DED7] text-sm text-[#183D32] placeholder:text-[#183D32]/40 focus:outline-none focus:border-[#183D32] focus:ring-2 focus:ring-[#B8F0C8] transition shadow-xs"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-xs font-semibold text-[#183D32] mb-1.5">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#183D32]/45 pointer-events-none" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a secure password"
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

          {/* Password Requirements Guide */}
          <div className="mt-2 flex items-center gap-4 text-[11px] text-[#183D32]/65">
            <div className="flex items-center gap-1">
              <span
                className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-full text-[9px] ${
                  isPasswordLongEnough
                    ? 'bg-[#B8F0C8] text-[#183D32] font-bold'
                    : 'bg-[#E4EAE6] text-[#183D32]/40'
                }`}
              >
                {isPasswordLongEnough ? <Check className="w-2.5 h-2.5" /> : '•'}
              </span>
              <span>8+ characters</span>
            </div>
            <div className="flex items-center gap-1">
              <span
                className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-full text-[9px] ${
                  hasNumber
                    ? 'bg-[#B8F0C8] text-[#183D32] font-bold'
                    : 'bg-[#E4EAE6] text-[#183D32]/40'
                }`}
              >
                {hasNumber ? <Check className="w-2.5 h-2.5" /> : '•'}
              </span>
              <span>At least 1 number</span>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <p className="text-[11px] text-[#183D32]/55 leading-relaxed pt-1">
          By creating an account, you agree to our Terms of Service and Privacy Policy. All token keys are encrypted using AES-256.
        </p>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 py-3 rounded-xl bg-[#B8F0C8] hover:bg-[#a6e6b8] text-[#183D32] font-semibold text-sm shadow-xs transition duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-[#183D32]/25 border-t-[#183D32] rounded-full animate-spin" />
              Creating account...
            </span>
          ) : (
            <>
              Create account
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {/* Switch to Login */}
      <p className="mt-6 text-center text-xs text-[#183D32]/70 font-normal">
        Already have an account?{' '}
        <Link
          href="/auth/login"
          className="font-bold text-[#183D32] hover:underline underline-offset-2"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}

export default function SignUpPage() {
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

        {/* Center Main Form Wrapped in Suspense */}
        <div className="my-auto py-8 sm:py-10 max-w-md w-full mx-auto">
          <Suspense
            fallback={
              <div className="py-12 flex justify-center">
                <div className="w-6 h-6 border-2 border-[#183D32]/20 border-t-[#183D32] rounded-full animate-spin" />
              </div>
            }
          >
            <SignUpFormContent />
          </Suspense>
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

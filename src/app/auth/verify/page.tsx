'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export default function VerifyPage() {
  return (
    <div className="min-h-screen bg-[#090D16] flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        <div className="inline-flex items-center gap-2.5 mb-6">
          <div className="h-10 w-10 rounded-xl bg-violet-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">TrendPost.AI</span>
        </div>

        <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-8 shadow-2xl">
          <div className="w-12 h-12 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-bold text-white">Email Verified!</h2>
          <p className="mt-2 text-xs text-slate-300 leading-relaxed">
            Your credentials have been successfully authenticated with Supabase Auth. Your workspace is ready for setup.
          </p>

          <div className="mt-8">
            <Link
              href="/onboarding"
              className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition"
            >
              Start Onboarding Wizard <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

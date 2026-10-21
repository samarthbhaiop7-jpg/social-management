'use client';

import React, { useState } from 'react';
import {
  CreditCard,
  Zap,
  CheckCircle2,
  TrendingUp,
  Share2,
  Users,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function BillingUsagePage() {
  const { workspace, subscription, socialAccounts, posts, addToast } = useApp();

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  const accountsUsed = socialAccounts.length;
  const postsPublishedThisMonth = posts.filter((p) => p.status === 'published').length;
  const aiGenerationsUsed = 42;

  const handleUpgrade = (tier: string) => {
    addToast('info', 'Checkout Integration', `Stripe checkout session initialized for ${tier} tier.`);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-2">
            <Zap className="h-3.5 w-3.5 text-violet-400" />
            <span>Active Plan: {subscription.tier.toUpperCase()} • Status: {subscription.status}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Billing & Usage Quotas</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Monitor monthly publishing volumes, connected channel limits, and AI generation quotas.
          </p>
        </div>
      </div>

      {/* Usage Progress Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Connected Channels Meter */}
        <div className="p-6 rounded-2xl bg-[#0F1629] border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5 font-bold text-white">
              <Users className="h-4 w-4 text-violet-400" /> Connected Accounts
            </span>
            <span className="font-mono text-slate-300">
              {accountsUsed} / {subscription.max_connected_accounts}
            </span>
          </div>
          <div className="h-2.5 w-full bg-[#090D16] rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full"
              style={{
                width: `${Math.min(100, (accountsUsed / subscription.max_connected_accounts) * 100)}%`,
              }}
            />
          </div>
          <div className="text-[11px] text-slate-400 flex justify-between">
            <span>{subscription.max_connected_accounts - accountsUsed} slots available</span>
            <span className="text-violet-400 font-semibold">{((accountsUsed / subscription.max_connected_accounts) * 100).toFixed(0)}% Used</span>
          </div>
        </div>

        {/* Monthly Published Posts Meter */}
        <div className="p-6 rounded-2xl bg-[#0F1629] border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5 font-bold text-white">
              <Share2 className="h-4 w-4 text-blue-400" /> Monthly Published Posts
            </span>
            <span className="font-mono text-slate-300">
              {postsPublishedThisMonth} / {subscription.max_monthly_posts}
            </span>
          </div>
          <div className="h-2.5 w-full bg-[#090D16] rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full"
              style={{
                width: `${Math.min(100, (postsPublishedThisMonth / subscription.max_monthly_posts) * 100)}%`,
              }}
            />
          </div>
          <div className="text-[11px] text-slate-400 flex justify-between">
            <span>Resets in 15 days</span>
            <span className="text-blue-400 font-semibold">{((postsPublishedThisMonth / subscription.max_monthly_posts) * 100).toFixed(0)}% Used</span>
          </div>
        </div>

        {/* AI Generations Meter */}
        <div className="p-6 rounded-2xl bg-[#0F1629] border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5 font-bold text-white">
              <Sparkles className="h-4 w-4 text-pink-400" /> AI Generations
            </span>
            <span className="font-mono text-slate-300">
              {aiGenerationsUsed} / {subscription.max_ai_generations}
            </span>
          </div>
          <div className="h-2.5 w-full bg-[#090D16] rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-pink-600 to-purple-500 rounded-full"
              style={{
                width: `${Math.min(100, (aiGenerationsUsed / subscription.max_ai_generations) * 100)}%`,
              }}
            />
          </div>
          <div className="text-[11px] text-slate-400 flex justify-between">
            <span>{subscription.max_ai_generations - aiGenerationsUsed} generations left</span>
            <span className="text-pink-400 font-semibold">{((aiGenerationsUsed / subscription.max_ai_generations) * 100).toFixed(0)}% Used</span>
          </div>
        </div>
      </div>

      {/* Subscription Plans Card Strip */}
      <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white">Available Subscription Plans</h3>
            <p className="text-xs text-slate-400">Upgrade or adjust plan quotas for {workspace.name}</p>
          </div>

          <div className="inline-flex items-center gap-2 p-1 rounded-xl bg-[#090D16] border border-slate-800 text-xs">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-3 py-1 rounded-lg font-semibold transition ${
                billingCycle === 'monthly' ? 'bg-violet-600 text-white' : 'text-slate-400'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-3 py-1 rounded-lg font-semibold transition ${
                billingCycle === 'annual' ? 'bg-violet-600 text-white' : 'text-slate-400'
              }`}
            >
              Annual (20% Off)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Starter */}
          <div className="p-6 rounded-xl bg-[#090D16] border border-slate-800 flex flex-col justify-between">
            <div>
              <h4 className="text-base font-bold text-white">Starter Free</h4>
              <div className="mt-2 text-2xl font-extrabold text-white">$0</div>
              <ul className="mt-4 space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">✓ 3 Connected Accounts</li>
                <li className="flex items-center gap-2">✓ 30 Published Posts / Mo</li>
                <li className="flex items-center gap-2">✓ 50 AI Generations</li>
              </ul>
            </div>
            <button
              disabled
              className="mt-6 w-full py-2 rounded-xl bg-slate-800 text-slate-500 font-semibold text-xs cursor-not-allowed"
            >
              Default Plan
            </button>
          </div>

          {/* Pro (Current) */}
          <div className="p-6 rounded-xl bg-gradient-to-b from-violet-950/40 to-[#090D16] border-2 border-violet-500 flex flex-col justify-between shadow-xl relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-violet-600 text-white text-[10px] font-bold uppercase">
              Current Plan
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Pro Creator</h4>
              <div className="mt-2 text-2xl font-extrabold text-white">
                {billingCycle === 'annual' ? '$29' : '$36'}{' '}
                <span className="text-xs font-normal text-slate-400">/mo</span>
              </div>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2 text-violet-300 font-semibold">✓ 25 Connected Accounts</li>
                <li className="flex items-center gap-2 text-violet-300 font-semibold">✓ 500 Posts / Month</li>
                <li className="flex items-center gap-2 text-violet-300 font-semibold">✓ 300 AI Generations</li>
                <li className="flex items-center gap-2">✓ Google Trends Engine</li>
                <li className="flex items-center gap-2">✓ Persistent Background Queue</li>
              </ul>
            </div>
            <button
              onClick={() => handleUpgrade('Pro')}
              className="mt-6 w-full py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs transition"
            >
              Manage Payment Details
            </button>
          </div>

          {/* Agency */}
          <div className="p-6 rounded-xl bg-[#090D16] border border-slate-800 flex flex-col justify-between">
            <div>
              <h4 className="text-base font-bold text-white">Agency & Enterprise</h4>
              <div className="mt-2 text-2xl font-extrabold text-white">
                {billingCycle === 'annual' ? '$89' : '$109'}{' '}
                <span className="text-xs font-normal text-slate-400">/mo</span>
              </div>
              <ul className="mt-4 space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">✓ 100+ Connected Accounts</li>
                <li className="flex items-center gap-2">✓ Unlimited Publishing & Queue</li>
                <li className="flex items-center gap-2">✓ Multi-Workspace Isolation</li>
                <li className="flex items-center gap-2">✓ Team Roles & Approvals</li>
              </ul>
            </div>
            <button
              onClick={() => handleUpgrade('Agency')}
              className="mt-6 w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition"
            >
              Upgrade to Agency
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

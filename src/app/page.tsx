'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Share2,
  Calendar,
  Layers,
  Zap,
  CheckCircle2,
  ShieldCheck,
  ChevronDown,
  Globe2,
  Play,
  BarChart3,
  Check,
} from 'lucide-react';
import {
  InstagramIcon as Instagram,
  TwitterIcon as Twitter,
  LinkedInIcon as Linkedin,
  YouTubeIcon as Youtube,
} from '@/components/icons/PlatformIcons';

export default function LandingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const platforms = [
    { name: 'Instagram', icon: '📸', color: 'from-pink-500 to-purple-500' },
    { name: 'X / Twitter', icon: '𝕏', color: 'from-slate-700 to-slate-900' },
    { name: 'YouTube', icon: '▶️', color: 'from-red-500 to-red-700' },
    { name: 'TikTok', icon: '🎵', color: 'from-cyan-400 to-pink-500' },
    { name: 'LinkedIn', icon: '💼', color: 'from-blue-600 to-blue-800' },
    { name: 'Facebook', icon: '📘', color: 'from-blue-500 to-blue-700' },
    { name: 'Pinterest', icon: '📌', color: 'from-rose-500 to-red-600' },
  ];

  const faqs = [
    {
      q: 'How does TrendPost AI discover trending topics?',
      a: 'TrendPost AI indexes real-time Google Trends data alongside proprietary velocity filters. We analyze query volume, breakout velocity, and category momentum across 12+ industry niches so you can ride viral waves early.',
    },
    {
      q: 'Does it post directly to social media accounts without manual intervention?',
      a: 'Yes. TrendPost AI connects to official platform APIs (Meta Graph API, X v2 API, LinkedIn UGC, YouTube Data API v3, TikTok Content Posting API, Pinterest API). You can publish instantly or schedule posts into an automated persistent background queue.',
    },
    {
      q: 'Can I connect multiple accounts from the same platform?',
      a: 'Absolutely. Whether you manage 3 client accounts or 100+ creator profiles, TrendPost AI provides multi-workspace isolation and bulk publishing across dozens of accounts simultaneously with independent per-account progress tracking.',
    },
    {
      q: 'Are my social media passwords stored on your servers?',
      a: 'Never. We strictly use official OAuth 2.0 authorization flows. You grant permissions through the official platform login screen, and we store encrypted access tokens server-side using AES-256-GCM encryption.',
    },
    {
      q: 'What languages does the AI Content Studio support?',
      a: 'We natively support English and Hindi for hooks, viral scripts, platform captions, and hashtag clusters, with an expandable multi-language engine capable of generating content for international markets.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 flex flex-col selection:bg-violet-600 selection:text-white">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#090D16]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              TrendPost<span className="text-violet-400">.AI</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-slate-200 transition">
              Features
            </a>
            <a href="#workflow" className="hover:text-slate-200 transition">
              How It Works
            </a>
            <a href="#platforms" className="hover:text-slate-200 transition">
              Platforms
            </a>
            <a href="#pricing" className="hover:text-slate-200 transition">
              Pricing
            </a>
            <a href="#faq" className="hover:text-slate-200 transition">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="text-sm font-medium text-slate-300 hover:text-white px-3 py-2 transition"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium rounded-xl group bg-gradient-to-br from-purple-600 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white shadow-lg shadow-purple-900/30 transition-all hover:scale-[1.02]"
            >
              <span className="relative px-4 py-2 transition-all ease-in duration-75 rounded-[10px] bg-gradient-to-r from-violet-600 to-indigo-600 flex items-center gap-2">
                Launch Workspace
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        {/* Glow backdrop effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-violet-600/25 via-indigo-500/20 to-blue-600/10 blur-[130px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-semibold mb-8 animate-in fade-in slide-in-from-top-3">
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            <span>AI-Driven Social Orchestration 2.0</span>
            <span className="text-slate-500">•</span>
            <span className="text-violet-200 flex items-center gap-1">
              Google Trends Live Sync <TrendingUp className="h-3 w-3" />
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.12]">
            Create Once. <br className="hidden sm:inline" />
            <span className="text-gradient-purple">Publish Everywhere.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-300/90 max-w-2xl mx-auto leading-relaxed">
            Discover breakout trends, generate platform-optimized scripts & visual hooks with AI,
            and distribute content across 100+ social accounts from one intelligent command center.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard/composer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-base shadow-xl shadow-violet-600/30 transition-all flex items-center justify-center gap-2.5"
            >
              Start Creating Free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard/trends"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 font-semibold text-base transition-all flex items-center justify-center gap-2"
            >
              <TrendingUp className="h-4 w-4 text-violet-400" />
              Explore Live Trends
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Official OAuth APIs
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> 1-Click Multi-Account Sync
            </span>
          </div>

          {/* Interactive Dashboard UI Preview Card */}
          <div className="mt-16 max-w-6xl mx-auto relative rounded-2xl p-1.5 bg-gradient-to-b from-slate-700/50 via-slate-800/20 to-transparent shadow-2xl">
            <div className="rounded-xl bg-[#0F1629] border border-slate-800 overflow-hidden shadow-2xl">
              {/* Fake Browser Top Chrome */}
              <div className="bg-[#0B0F17] border-b border-slate-800 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-3 text-xs font-mono text-slate-400 bg-slate-900/80 px-3 py-1 rounded-md border border-slate-800">
                    app.trendpost.ai/dashboard
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-medium text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live 7 Channels
                  </span>
                </div>
              </div>

              {/* Preview Content Grid */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 text-left">
                {/* Left Mini Stats */}
                <div className="md:col-span-4 space-y-4">
                  <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                    <div className="text-xs text-slate-400 font-medium">Discovered Trend Velocity</div>
                    <div className="text-2xl font-bold text-white mt-1 flex items-center justify-between">
                      Autonomous AI
                      <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/50 px-2 py-1 rounded-md border border-emerald-800/30">
                        +340% Breakout
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">
                      High search surge in US & UK across Tech & Founder niches.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                    <div className="text-xs text-slate-400 font-medium">Multi-Account Publishing Engine</div>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5 text-slate-300">
                          <Instagram className="h-3.5 w-3.5 text-pink-400" /> @apexgrowth.ai
                        </span>
                        <span className="text-emerald-400 font-medium">Published ✓</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5 text-slate-300">
                          <Twitter className="h-3.5 w-3.5 text-blue-400" /> @ApexTrendsAI
                        </span>
                        <span className="text-emerald-400 font-medium">Published ✓</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5 text-slate-300">
                          <Linkedin className="h-3.5 w-3.5 text-blue-500" /> Apex Innovations
                        </span>
                        <span className="text-emerald-400 font-medium">Published ✓</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Composer / Studio Preview */}
                <div className="md:col-span-8 p-5 rounded-xl bg-slate-900/60 border border-violet-500/20 relative">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-lg bg-violet-600/20 text-violet-400 flex items-center justify-center font-bold text-xs">
                        AI
                      </div>
                      <span className="text-sm font-semibold text-slate-200">
                        AI Studio: Generated Multi-Platform Script & Hook
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                      Language: English + Hindi
                    </span>
                  </div>

                  <div className="space-y-3 font-mono text-xs text-slate-300 bg-[#090D16] p-4 rounded-lg border border-slate-800">
                    <p className="text-violet-400 font-semibold">
                      [HOOK - 0:00 - 0:03] &quot;Most founders are still doing 20 hours of manual social distribution. Here is how autonomous agent pipelines deploy everywhere in 90 seconds.&quot;
                    </p>
                    <p className="text-slate-300">
                      [SCENE 1] Dynamic split screen showcasing Google Trends curve spiking next to our instant multi-channel dispatch terminal.
                    </p>
                    <p className="text-slate-400 text-[11px]">
                      Hashtags: #TrendPost #CreatorEconomy #AIAgents #MultiPublishing #BuildInPublic
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="w-2 h-2 rounded-full bg-violet-400" />
                      Auto-adapted for 5 selected platform ratios (9:16 & 1:1)
                    </div>
                    <Link
                      href="/dashboard/composer"
                      className="text-xs bg-violet-600 hover:bg-violet-500 text-white font-semibold px-3 py-1.5 rounded-lg transition"
                    >
                      Open in Composer →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Platforms Strip */}
      <section id="platforms" className="py-12 border-y border-slate-800/80 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold tracking-wider uppercase text-slate-400 mb-6">
            Directly Integrated with Official Developer APIs
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            {platforms.map((p) => (
              <div
                key={p.name}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 text-sm font-medium hover:border-slate-700 transition"
              >
                <span className="text-lg">{p.icon}</span>
                <span>{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="workflow" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-semibold text-violet-400 uppercase tracking-widest">
              Frictionless Pipeline
            </h2>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              From Trend Spike to Omnichannel Publishing in 3 Steps
            </p>
            <p className="mt-4 text-base text-slate-400">
              Stop juggling 7 different browser tabs, copying and pasting captions, and re-exporting videos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-[#0F1629] border border-slate-800/90 relative group hover:border-violet-500/40 transition">
              <div className="w-12 h-12 rounded-xl bg-violet-600/20 text-violet-400 flex items-center justify-center font-bold text-lg mb-6 border border-violet-500/30">
                1
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Discover Velocity Trends</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Filter by country, niche, or keyword. Our system tracks breakout velocity and search interest over time so you spot viral momentum before saturation.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-[#0F1629] border border-slate-800/90 relative group hover:border-violet-500/40 transition">
              <div className="w-12 h-12 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold text-lg mb-6 border border-indigo-500/30">
                2
              </div>
              <h3 className="text-xl font-bold text-white mb-3">AI Content Studio</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Transform any topic into viral hooks, multi-scene video scripts, platform-tailored captions, and hashtag bundles calibrated to your Brand Kit voice.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-[#0F1629] border border-slate-800/90 relative group hover:border-violet-500/40 transition">
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold text-lg mb-6 border border-blue-500/30">
                3
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Publish & Queue Everywhere</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Select your connected accounts. Review platform-specific previews, dispatch immediately or schedule across persistent queues with per-job retry controls.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two Workflows Breakdown */}
      <section id="features" className="py-20 bg-slate-950/60 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Workflow A */}
            <div className="p-8 sm:p-10 rounded-2xl bg-[#0F1629] border border-slate-800 relative">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-500/10 text-blue-400 text-xs font-semibold mb-6">
                Workflow A
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">Publish My Own Content</h3>
              <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                Already have produced videos or creatives? Upload them in 4K or 1080p, tweak captions per channel, select dozens of accounts, and monitor live publishing execution.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  Drag-and-drop video & image uploads with automatic aspect ratio check
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  Custom platform captions (e.g. 280-char X vs 3,000-char LinkedIn)
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  Schedule across timezones with persistent background queue workers
                </li>
              </ul>
              <div className="mt-8">
                <Link
                  href="/dashboard/composer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300"
                >
                  Explore Composer <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Workflow B */}
            <div className="p-8 sm:p-10 rounded-2xl bg-[#0F1629] border border-violet-500/30 relative">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-violet-500/10 text-violet-400 text-xs font-semibold mb-6">
                Workflow B
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">Discover Trends & Create With AI</h3>
              <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                Eliminate writer&apos;s block. Discover what&apos;s surging in real estate, tech, finance, or entertainment. Generate complete hooks, scripts, and captions in 1 click.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0" />
                  Real Google Trends data filtered by country, niche, and velocity
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0" />
                  Multi-angle hooks, scene-by-scene script breakdowns, and hashtags
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0" />
                  English & Hindi multilingual support with brand kit voice adherence
                </li>
              </ul>
              <div className="mt-8">
                <Link
                  href="/dashboard/trends"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-violet-300"
                >
                  Explore Trend Studio <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-semibold text-violet-400 uppercase tracking-widest">
              Simple, Predictable Plans
            </h2>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Scale Your Social Reach, Not Your Overhead
            </p>
            <p className="mt-4 text-base text-slate-400">
              Choose the plan built for your publishing volume. Upgrade or downgrade anytime.
            </p>

            {/* Billing Toggle */}
            <div className="mt-8 inline-flex items-center gap-3 p-1 rounded-xl bg-slate-900 border border-slate-800">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                  billingCycle === 'monthly'
                    ? 'bg-violet-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                  billingCycle === 'annual'
                    ? 'bg-violet-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Annual <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded">Save 20%</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Free Tier */}
            <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">Starter Free</h3>
                <p className="text-xs text-slate-400 mt-1">For individual creators starting their publishing workflow.</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">$0</span>
                  <span className="text-xs text-slate-400">/month</span>
                </div>
                <ul className="mt-8 space-y-3.5 text-xs text-slate-300">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400" /> 3 Connected Social Accounts
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400" /> 30 Published Posts / Month
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400" /> 50 AI Text Generations
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400" /> Basic Trend Discovery
                  </li>
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  href="/auth/signup"
                  className="block w-full py-2.5 text-center rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition"
                >
                  Get Started Free
                </Link>
              </div>
            </div>

            {/* Pro Tier (Popular) */}
            <div className="p-8 rounded-2xl bg-gradient-to-b from-[#161F36] to-[#0F1629] border-2 border-violet-500 relative flex flex-col justify-between shadow-2xl shadow-violet-950/40">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-violet-600 text-white text-[11px] font-bold tracking-wide uppercase shadow">
                Most Popular
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Pro Creator</h3>
                <p className="text-xs text-slate-300 mt-1">For serious creators and growing personal brands.</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">
                    {billingCycle === 'annual' ? '$29' : '$36'}
                  </span>
                  <span className="text-xs text-slate-400">/month</span>
                </div>
                <ul className="mt-8 space-y-3.5 text-xs text-slate-200">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-violet-400" /> 25 Connected Social Accounts
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-violet-400" /> 500 Posts / Month
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-violet-400" /> 300 AI Generations (Scripts + Captions)
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-violet-400" /> Full Google Trends Velocity Engine
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-violet-400" /> Persistent Background Queue & Retries
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-violet-400" /> Custom Brand Voice Injection
                  </li>
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  href="/auth/signup?plan=pro"
                  className="block w-full py-2.5 text-center rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs shadow-lg shadow-violet-600/30 transition"
                >
                  Start 14-Day Pro Trial
                </Link>
              </div>
            </div>

            {/* Agency Tier */}
            <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">Agency & Team</h3>
                <p className="text-xs text-slate-400 mt-1">For agencies managing client portfolios and multiple brands.</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">
                    {billingCycle === 'annual' ? '$89' : '$109'}
                  </span>
                  <span className="text-xs text-slate-400">/month</span>
                </div>
                <ul className="mt-8 space-y-3.5 text-xs text-slate-300">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400" /> 100+ Connected Accounts
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400" /> Unlimited Publishing & Scheduling
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400" /> Multi-Workspace Client Isolation
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400" /> Team Roles (Admin, Editor, Viewer)
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400" /> Content Approval Workflows
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400" /> Dedicated API Quota Support
                  </li>
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  href="/auth/signup?plan=agency"
                  className="block w-full py-2.5 text-center rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition"
                >
                  Get Agency Access
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="py-20 border-t border-slate-800/80 bg-slate-950/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-xs font-semibold text-violet-400 uppercase tracking-widest">
              Got Questions?
            </h2>
            <p className="mt-2 text-3xl font-extrabold text-white tracking-tight">
              Frequently Asked Questions
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between text-sm font-semibold text-slate-200 hover:text-white transition"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition-transform ${
                      openFaq === index ? 'rotate-180 text-violet-400' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-slate-800/40 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-r from-violet-950/40 via-slate-900 to-indigo-950/40 border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Ready to Automate Your Social Media Operations?
          </h2>
          <p className="mt-4 text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
            Join forward-thinking creators, marketing teams, and agency owners who publish once and reach millions everywhere.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/auth/signup"
              className="px-8 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm shadow-xl shadow-violet-600/30 transition flex items-center gap-2"
            >
              Get Started for Free <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#060910] text-slate-400 py-12 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-lg bg-violet-600 flex items-center justify-center">
              <Sparkles className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-sm font-bold text-white">TrendPost AI</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-500">Autonomous Social Publishing & Trend Discovery SaaS</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-200 transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-200 transition">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-slate-200 transition">
              Contact & Support
            </Link>
            <Link href="/docs/api" className="hover:text-slate-200 transition">
              API Documentation
            </Link>
          </div>

          <div className="text-slate-500">
            © 2026 TrendPost AI. Built with official OAuth 2.0 platform APIs.
          </div>
        </div>
      </footer>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Building,
  Target,
  Globe2,
  Check,
  Share2,
  CheckCircle2,
  Plus,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SocialPlatform } from '@/types';

export default function OnboardingPage() {
  const router = useRouter();
  const { workspace, setWorkspace, brandKit, updateBrandKit, connectAccount, addToast } = useApp();

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;

  // Step 1: Workspace Name
  const [workspaceName, setWorkspaceName] = useState(workspace.name || 'Apex Growth Labs');

  // Step 2: Niche
  const niches = [
    'Technology & AI',
    'Business & SaaS',
    'Finance & Crypto',
    'Real Estate',
    'Fitness & Health',
    'Gaming & Esports',
    'Fashion & Lifestyle',
    'Travel & Hospitality',
    'Food & Culinary',
    'Education & EdTech',
    'Entertainment',
    'General Trends',
  ];
  const [selectedNiche, setSelectedNiche] = useState(workspace.niche || 'Technology & AI');

  // Step 3: Target Country & Audience
  const countries = [
    { code: 'US', name: 'United States' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'IN', name: 'India' },
    { code: 'CA', name: 'Canada' },
    { code: 'AU', name: 'Australia' },
    { code: 'DE', name: 'Germany' },
    { code: 'FR', name: 'France' },
    { code: 'BR', name: 'Brazil' },
    { code: 'JP', name: 'Japan' },
    { code: 'GLOBAL', name: 'Global / Multi-Region' },
  ];
  const [selectedCountry, setSelectedCountry] = useState(workspace.target_country || 'US');
  const [targetAudience, setTargetAudience] = useState(
    brandKit.target_audience || 'Founders, creators, and digital marketers scaling brand influence'
  );

  // Step 4: Preferred Platforms
  const availablePlatforms: { id: SocialPlatform; name: string; icon: string }[] = [
    { id: 'instagram', name: 'Instagram', icon: '📸' },
    { id: 'twitter', name: 'X / Twitter', icon: '𝕏' },
    { id: 'youtube', name: 'YouTube', icon: '▶️' },
    { id: 'tiktok', name: 'TikTok', icon: '🎵' },
    { id: 'linkedin', name: 'LinkedIn', icon: '💼' },
    { id: 'facebook', name: 'Facebook', icon: '📘' },
    { id: 'pinterest', name: 'Pinterest', icon: '📌' },
  ];
  const [selectedPlatforms, setSelectedPlatforms] = useState<SocialPlatform[]>([
    'instagram',
    'twitter',
    'linkedin',
  ]);

  const togglePlatform = (p: SocialPlatform) => {
    setSelectedPlatforms((prev) =>
      prev.includes(p) ? prev.filter((item) => item !== p) : [...prev, p]
    );
  };

  // Step 5: Connect first account
  const [connectedFirst, setConnectedFirst] = useState(false);

  const handleConnectFirstAccount = (platform: SocialPlatform) => {
    connectAccount(platform, {
      account_name: `${workspaceName} (${platform})`,
      account_handle: `@${workspaceName.toLowerCase().replace(/\s+/g, '')}`,
    });
    setConnectedFirst(true);
    addToast('success', 'Account Linked!', `Primary ${platform} channel connected for this workspace.`);
  };

  const handleFinishOnboarding = () => {
    setWorkspace({
      ...workspace,
      name: workspaceName,
      niche: selectedNiche,
      target_country: selectedCountry,
      target_audience: targetAudience,
    });
    updateBrandKit({
      brand_name: workspaceName,
      target_audience: targetAudience,
    });
    addToast('success', 'Workspace Configured!', 'Welcome to your TrendPost AI Command Center.');
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#090D16] flex flex-col justify-between selection:bg-violet-600 selection:text-white">
      {/* Top Bar */}
      <header className="border-b border-slate-800/80 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-violet-600 flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold text-white text-base">TrendPost AI Onboarding</span>
        </div>
        <button
          onClick={() => {
            addToast('info', 'Onboarding Skipped', 'You can customize settings anytime in Settings.');
            router.push('/dashboard');
          }}
          className="text-xs text-slate-400 hover:text-slate-200 transition"
        >
          Skip to Dashboard →
        </button>
      </header>

      {/* Main Container */}
      <div className="max-w-2xl w-full mx-auto px-4 py-8 flex-1 flex flex-col justify-center">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-2">
            <span>
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-violet-400">
              {currentStep === 1 && 'Workspace Identity'}
              {currentStep === 2 && 'Niche Selection'}
              {currentStep === 3 && 'Target Audience & Region'}
              {currentStep === 4 && 'Platform Preferences'}
              {currentStep === 5 && 'Connect First Channel'}
            </span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Wizard Card */}
        <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-8 shadow-2xl">
          {/* STEP 1: Workspace Name */}
          {currentStep === 1 && (
            <div className="space-y-5 animate-in fade-in">
              <div className="w-12 h-12 rounded-xl bg-violet-600/20 text-violet-400 flex items-center justify-center mb-2">
                <Building className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">What is your brand or workspace name?</h2>
                <p className="text-xs text-slate-400 mt-1">
                  This will be used for client segregation, Brand Kit default styling, and post watermarking.
                </p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">Workspace Name</label>
                <input
                  type="text"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  placeholder="e.g. Acme Media Labs or Alex Rivers Brand"
                  className="w-full px-4 py-3 rounded-xl bg-[#090D16] border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-violet-500 transition"
                />
              </div>
            </div>
          )}

          {/* STEP 2: Niche Selection */}
          {currentStep === 2 && (
            <div className="space-y-5 animate-in fade-in">
              <div className="w-12 h-12 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-2">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Select your primary content niche</h2>
                <p className="text-xs text-slate-400 mt-1">
                  We use this to prioritize Google Trends velocity feeds and AI prompt generation templates.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto pr-1">
                {niches.map((niche) => (
                  <button
                    key={niche}
                    type="button"
                    onClick={() => setSelectedNiche(niche)}
                    className={`p-3 rounded-xl border text-xs font-medium text-left transition flex items-center justify-between ${
                      selectedNiche === niche
                        ? 'bg-violet-600/20 border-violet-500 text-violet-200'
                        : 'bg-[#090D16] border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span>{niche}</span>
                    {selectedNiche === niche && <Check className="h-3.5 w-3.5 text-violet-400" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Audience & Country */}
          {currentStep === 3 && (
            <div className="space-y-5 animate-in fade-in">
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center mb-2">
                <Globe2 className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Target audience and country</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Calibrate AI content voice, hashtags, and geographic trend velocity filters.
                </p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">Primary Country</label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#090D16] border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-violet-500 transition"
                >
                  {countries.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name} ({c.code})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">Target Audience Persona</label>
                <textarea
                  rows={3}
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  placeholder="Describe your ideal followers, clients, or viewers..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#090D16] border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-violet-500 transition resize-none"
                />
              </div>
            </div>
          )}

          {/* STEP 4: Preferred Platforms */}
          {currentStep === 4 && (
            <div className="space-y-5 animate-in fade-in">
              <div className="w-12 h-12 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center mb-2">
                <Share2 className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Select your target social channels</h2>
                <p className="text-xs text-slate-400 mt-1">
                  We will enable default preview cards and character limit warnings for these channels.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {availablePlatforms.map((p) => {
                  const isSelected = selectedPlatforms.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => togglePlatform(p.id)}
                      className={`p-3.5 rounded-xl border text-left transition flex items-center gap-3 ${
                        isSelected
                          ? 'bg-violet-600/20 border-violet-500 text-white'
                          : 'bg-[#090D16] border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-xl">{p.icon}</span>
                      <div className="flex-1">
                        <div className="text-xs font-semibold">{p.name}</div>
                      </div>
                      {isSelected && <Check className="h-3.5 w-3.5 text-violet-400" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: Connect First Account */}
          {currentStep === 5 && (
            <div className="space-y-5 animate-in fade-in">
              <div className="w-12 h-12 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center mb-2">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Connect your first channel</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Link an official social account now, or complete OAuth connection in the Connected Accounts tab anytime.
                </p>
              </div>

              <div className="space-y-2.5">
                {availablePlatforms.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-[#090D16] border border-slate-800"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{p.icon}</span>
                      <div>
                        <div className="text-xs font-semibold text-white">{p.name}</div>
                        <div className="text-[11px] text-slate-500">Official OAuth API Integration</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleConnectFirstAccount(p.id)}
                      className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-violet-600 text-slate-200 hover:text-white text-xs font-semibold transition"
                    >
                      Connect
                    </button>
                  </div>
                ))}
              </div>

              {connectedFirst && (
                <div className="p-3 rounded-lg bg-emerald-950/50 border border-emerald-800/40 text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Channel connected successfully! You are ready to publish.</span>
                </div>
              )}
            </div>
          )}

          {/* Bottom Step Actions */}
          <div className="mt-8 pt-5 border-t border-slate-800/80 flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStep((s) => s - 1)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white px-3 py-2 rounded-lg transition"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back
              </button>
            ) : (
              <div />
            )}

            {currentStep < totalSteps ? (
              <button
                type="button"
                onClick={() => setCurrentStep((s) => s + 1)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs transition"
              >
                Next Step <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinishOnboarding}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-violet-600/30 transition"
              >
                Complete & Launch Dashboard <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Footer info */}
      <footer className="text-center py-4 text-[11px] text-slate-500">
        TrendPost AI Architecture • Real OAuth & Persistent Background Worker Engine
      </footer>
    </div>
  );
}

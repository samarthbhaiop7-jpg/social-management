'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  Share2,
  Users,
  User,
  Store,
  Briefcase,
  Laptop,
  Megaphone,
  HeartHandshake,
  Compass,
  Layers,
  TrendingUp,
  Wand2,
  UploadCloud,
  Calendar,
  Zap,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import {
  InstagramIcon,
  TwitterIcon,
  LinkedInIcon,
  YouTubeIcon,
  TikTokIcon,
  FacebookIcon,
  PinterestIcon,
  ThreadsIcon,
  BlueskyIcon,
  MastodonIcon,
  SnapchatIcon,
} from '@/components/icons/PlatformIcons';

// TrendPost AI Geometric Logo
function TrendPostLogo({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className}>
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
  );
}

// User Type Options
interface UserTypeOption {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

const USER_TYPES: UserTypeOption[] = [
  {
    id: 'solo_creator',
    title: 'Solo creator',
    desc: 'Creating & publishing content independently',
    icon: <User className="w-5 h-5 text-[#183D32]" />,
  },
  {
    id: 'small_business',
    title: 'Small business owner',
    desc: 'Promoting products, services & local presence',
    icon: <Store className="w-5 h-5 text-[#183D32]" />,
  },
  {
    id: 'marketing_team',
    title: 'Company marketing team',
    desc: 'Scaling brand visibility & customer pipeline',
    icon: <Briefcase className="w-5 h-5 text-[#183D32]" />,
  },
  {
    id: 'freelancer',
    title: 'Freelancer / consultant',
    desc: 'Managing content for multiple clients',
    icon: <Laptop className="w-5 h-5 text-[#183D32]" />,
  },
  {
    id: 'marketing_agency',
    title: 'Marketing agency',
    desc: 'High-volume multi-brand publishing & reporting',
    icon: <Megaphone className="w-5 h-5 text-[#183D32]" />,
  },
  {
    id: 'non_profit',
    title: 'Non-profit organization',
    desc: 'Driving community impact & awareness',
    icon: <HeartHandshake className="w-5 h-5 text-[#183D32]" />,
  },
  {
    id: 'other',
    title: 'Other',
    desc: 'Custom personal or organizational workflow',
    icon: <Compass className="w-5 h-5 text-[#183D32]" />,
  },
];

// Workflow Options
const WORKFLOW_OPTIONS = [
  { id: 'direct_post', label: 'I post directly on social media.' },
  { id: 'management_tool', label: 'I use a social media management tool.' },
  { id: 'meta_suite', label: 'I use Meta Business Suite.' },
  { id: 'platform_tools', label: 'I use tools for specific social platforms.' },
  { id: 'ai_tools', label: 'I use AI tools to create content.' },
  { id: 'other_workflow', label: 'Other.' },
];

// Account Count Options
const ACCOUNT_COUNTS = [
  { id: '1-3', label: '1–3', desc: 'Starter presence' },
  { id: '4-9', label: '4–9', desc: 'Growing multi-channel brand' },
  { id: '10-25', label: '10–25', desc: 'Professional portfolio' },
  { id: '26-50', label: '26–50', desc: 'Agency / multi-client scale' },
  { id: '51-100', label: '51–100', desc: 'Enterprise volume' },
  { id: '100+', label: '100+', desc: 'Omnichannel network' },
];

// Platform Cards
interface PlatformOption {
  id: string;
  name: string;
  icon: React.ReactNode;
  bg: string;
  verified: boolean;
}

const PLATFORMS: PlatformOption[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    icon: <InstagramIcon className="w-5 h-5 text-[#E1306C]" />,
    bg: 'bg-white',
    verified: true,
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: <FacebookIcon className="w-5 h-5 text-[#1877F2]" />,
    bg: 'bg-white',
    verified: true,
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: <TikTokIcon className="w-5 h-5 text-black" />,
    bg: 'bg-white',
    verified: true,
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: <YouTubeIcon className="w-5 h-5 text-[#FF0000]" />,
    bg: 'bg-white',
    verified: true,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: <LinkedInIcon className="w-5 h-5 text-[#0A66C2]" />,
    bg: 'bg-white',
    verified: true,
  },
  {
    id: 'twitter',
    name: 'X',
    icon: <TwitterIcon className="w-4 h-4 text-[#183D32]" />,
    bg: 'bg-white',
    verified: true,
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    icon: <PinterestIcon className="w-5 h-5 text-[#E60023]" />,
    bg: 'bg-white',
    verified: true,
  },
  {
    id: 'threads',
    name: 'Threads',
    icon: <ThreadsIcon className="w-4 h-4 text-[#183D32]" />,
    bg: 'bg-white',
    verified: true,
  },
  {
    id: 'bluesky',
    name: 'Bluesky',
    icon: <BlueskyIcon className="w-5 h-5 text-[#1185FE]" />,
    bg: 'bg-white',
    verified: true,
  },
  {
    id: 'mastodon',
    name: 'Mastodon',
    icon: <MastodonIcon className="w-5 h-5 text-[#6364FF]" />,
    bg: 'bg-white',
    verified: false,
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    icon: <SnapchatIcon className="w-5 h-5 text-[#FFFC00]" />,
    bg: 'bg-white',
    verified: false,
  },
  {
    id: 'other',
    name: 'Other',
    icon: <Layers className="w-5 h-5 text-[#183D32]" />,
    bg: 'bg-white',
    verified: false,
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { userProfile, updateUserProfile, addToast } = useApp();

  // Current Step:
  // 1 = Welcome Screen
  // 2 = User Type Selection
  // 3 = Current Social Media Workflow
  // 4 = Number of Social Accounts
  // 5 = Social Media Platforms
  // 6 = Final Screen (Personalized summary)
  const [currentStep, setCurrentStep] = useState(1);
  const totalInteractiveSteps = 5; // Steps 2 through 6

  // Selections state
  const [selectedUserType, setSelectedUserType] = useState<string>(
    userProfile.creator_type || 'solo_creator'
  );
  const [selectedWorkflows, setSelectedWorkflows] = useState<string[]>(
    userProfile.current_workflows || ['direct_post', 'ai_tools']
  );
  const [selectedAccountCount, setSelectedAccountCount] = useState<string>(
    userProfile.account_count || '1-3'
  );
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(
    userProfile.target_platforms || ['instagram', 'tiktok', 'youtube', 'linkedin']
  );

  // Workflow toggle
  const toggleWorkflow = (id: string) => {
    setSelectedWorkflows((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Platform toggle
  const togglePlatform = (id: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Skip Onboarding Action (Mandatory feature)
  const handleSkipOnboarding = () => {
    updateUserProfile({
      onboarding_completed: true,
      creator_type: selectedUserType,
      current_workflows: selectedWorkflows,
      account_count: selectedAccountCount,
      target_platforms: selectedPlatforms,
    });
    addToast(
      'info',
      'Onboarding Skipped',
      'Your workspace preferences have been saved. You can adjust them anytime in Settings.'
    );
    router.push('/dashboard');
  };

  // Complete Onboarding Action
  const handleFinishOnboarding = () => {
    updateUserProfile({
      onboarding_completed: true,
      creator_type: selectedUserType,
      current_workflows: selectedWorkflows,
      account_count: selectedAccountCount,
      target_platforms: selectedPlatforms,
    });
    addToast(
      'success',
      'Workspace Ready!',
      'Your personalized dashboard and publishing workflows have been initialized.'
    );
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#183D32] flex flex-col justify-between selection:bg-[#B8F0C8] selection:text-[#183D32] relative overflow-hidden">
      {/* Top Persistent Navigation Bar */}
      <header className="relative z-30 px-6 sm:px-10 py-5 flex items-center justify-between border-b border-[#E4EAE6] bg-[#FAFAF7]/90 backdrop-blur-md">
        <Link href="/" className="inline-flex items-center gap-2.5 group">
          <TrendPostLogo className="w-8 h-8 transition-transform group-hover:scale-105" />
          <span className="text-xl font-bold tracking-tight text-[#183D32]">
            TrendPost <span className="text-[#2E7D5B]">AI</span>
          </span>
        </Link>

        {/* Global Skip Onboarding Button (Visible on every screen) */}
        <button
          type="button"
          onClick={handleSkipOnboarding}
          className="text-xs font-semibold text-[#183D32]/70 hover:text-[#183D32] px-3.5 py-1.5 rounded-full hover:bg-[#EBF7EE] transition flex items-center gap-1.5"
          aria-label="Skip onboarding and proceed to dashboard"
        >
          <span>Skip onboarding</span>
          <span className="text-sm">→</span>
        </button>
      </header>

      {/* Main Multi-Step Content Area */}
      <main className="flex-1 flex flex-col justify-center items-center px-4 sm:px-6 py-8 sm:py-12 relative z-20 max-w-4xl w-full mx-auto">
        {/* Progress Bar (Visible for steps 2 to 5) */}
        {currentStep >= 2 && currentStep <= 5 && (
          <div className="w-full max-w-xl mx-auto mb-8 sm:mb-10">
            <div className="flex items-center justify-between text-xs font-semibold text-[#183D32]/60 mb-2.5">
              <span>Step {currentStep - 1} of 4</span>
              <span className="text-[#183D32] font-bold">
                {currentStep === 2 && 'Your Profile'}
                {currentStep === 3 && 'Current Workflow'}
                {currentStep === 4 && 'Account Scale'}
                {currentStep === 5 && 'Target Platforms'}
              </span>
            </div>
            {/* Step Track */}
            <div className="h-1.5 w-full bg-[#E4EAE6] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#183D32] transition-all duration-500 ease-out rounded-full"
                style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STEP 1: WELCOME SCREEN                                       */}
        {/* ============================================================ */}
        {currentStep === 1 && (
          <div className="w-full max-w-2xl text-center py-6 sm:py-10 relative">
            {/* Ambient Background Floating Platform Icons */}
            <div className="absolute inset-0 pointer-events-none -z-10 overflow-visible opacity-50 hidden sm:block">
              <div className="absolute top-2 left-6 animate-float-1 p-3 rounded-2xl bg-white border border-[#FAD7E0] shadow-sm">
                <InstagramIcon className="w-5 h-5 text-[#E1306C]" />
              </div>
              <div className="absolute top-10 right-10 animate-float-2 p-3 rounded-2xl bg-white border border-[#FDDCDC] shadow-sm">
                <YouTubeIcon className="w-5 h-5 text-[#FF0000]" />
              </div>
              <div className="absolute bottom-12 left-10 animate-float-3 p-3 rounded-2xl bg-white border border-[#E5E9E7] shadow-sm">
                <TikTokIcon className="w-4 h-4 text-black" />
              </div>
              <div className="absolute bottom-16 right-8 animate-float-1 p-3 rounded-2xl bg-white border border-[#D8E7F6] shadow-sm">
                <LinkedInIcon className="w-5 h-5 text-[#0A66C2]" />
              </div>
              <div className="absolute top-24 left-1/4 animate-float-2 p-2.5 rounded-xl bg-white border border-[#D6EAFC] shadow-xs">
                <BlueskyIcon className="w-4 h-4 text-[#1185FE]" />
              </div>
              <div className="absolute bottom-6 right-1/3 animate-float-3 p-2.5 rounded-xl bg-white border border-[#E4EAE6] shadow-xs">
                <ThreadsIcon className="w-4 h-4 text-[#183D32]" />
              </div>
            </div>

            {/* Welcome Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#B8F0C8]/60 border border-[#9DE0B3]/70 text-[#183D32] text-xs font-bold mb-4 shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personalized Setup</span>
            </div>

            {/* Headline & Subtitle */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-[#183D32] tracking-tight leading-[1.1]">
              Welcome to TrendPost AI 👋
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#183D32]/75 max-w-lg mx-auto leading-relaxed">
              Let&apos;s personalize your content workspace to fit your creative routine and publishing goals.
            </p>

            {/* Main Action Button */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#B8F0C8] hover:bg-[#a6e6b8] text-[#183D32] font-semibold text-sm sm:text-base shadow-sm transition duration-200 flex items-center justify-center gap-2"
              >
                Let&apos;s get started <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleSkipOnboarding}
                className="text-xs font-semibold text-[#183D32]/60 hover:text-[#183D32] px-4 py-2 transition"
              >
                Skip straight to dashboard
              </button>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STEP 2: USER TYPE SELECTION                                  */}
        {/* ============================================================ */}
        {currentStep === 2 && (
          <div className="w-full max-w-2xl">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#183D32] tracking-tight">
                How would you describe yourself?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#183D32]/70">
                This helps us calibrate your recommended publishing velocity and AI templates.
              </p>
            </div>

            {/* Selectable Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
              {USER_TYPES.map((type) => {
                const isSelected = selectedUserType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedUserType(type.id)}
                    className={`p-4 rounded-2xl border text-left transition-all duration-200 flex items-start gap-3.5 ${
                      isSelected
                        ? 'bg-[#EBF7EE] border-[#183D32] shadow-sm ring-1 ring-[#183D32]'
                        : 'bg-white border-[#D9EBDD] hover:border-[#183D32]/40 shadow-xs'
                    }`}
                  >
                    <div
                      className={`p-2.5 rounded-xl transition-colors ${
                        isSelected ? 'bg-[#B8F0C8]' : 'bg-[#FAFAF7]'
                      }`}
                    >
                      {type.icon}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-bold text-[#183D32] flex items-center justify-between">
                        <span>{type.title}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#183D32]" />}
                      </div>
                      <p className="text-xs text-[#183D32]/65 mt-0.5 leading-relaxed">
                        {type.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <div className="mt-8 pt-5 border-t border-[#E4EAE6] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#183D32]/60 hover:text-[#183D32] transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="text-xs font-semibold text-[#183D32]/60 hover:text-[#183D32] px-3 py-2 transition"
                >
                  Skip
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="px-6 py-2.5 rounded-xl bg-[#B8F0C8] hover:bg-[#a6e6b8] text-[#183D32] font-semibold text-xs transition shadow-xs flex items-center gap-2"
                >
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STEP 3: CURRENT SOCIAL MEDIA WORKFLOW                        */}
        {/* ============================================================ */}
        {currentStep === 3 && (
          <div className="w-full max-w-2xl">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#183D32] tracking-tight">
                How do you currently manage your social media?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#183D32]/70">
                Select all that apply to how your content is produced and shared today.
              </p>
            </div>

            {/* Selectable Options (Multi-select) */}
            <div className="space-y-2.5">
              {WORKFLOW_OPTIONS.map((wf) => {
                const isSelected = selectedWorkflows.includes(wf.id);
                return (
                  <button
                    key={wf.id}
                    type="button"
                    onClick={() => toggleWorkflow(wf.id)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#EBF7EE] border-[#183D32] shadow-xs'
                        : 'bg-white border-[#D9EBDD] hover:border-[#183D32]/40 shadow-xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-[#183D32]">{wf.label}</span>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-[#183D32] border-[#183D32] text-white'
                          : 'border-[#C4D9CD] bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <div className="mt-8 pt-5 border-t border-[#E4EAE6] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#183D32]/60 hover:text-[#183D32] transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  className="text-xs font-semibold text-[#183D32]/60 hover:text-[#183D32] px-3 py-2 transition"
                >
                  Skip
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  className="px-6 py-2.5 rounded-xl bg-[#B8F0C8] hover:bg-[#a6e6b8] text-[#183D32] font-semibold text-xs transition shadow-xs flex items-center gap-2"
                >
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STEP 4: NUMBER OF SOCIAL ACCOUNTS                            */}
        {/* ============================================================ */}
        {currentStep === 4 && (
          <div className="w-full max-w-2xl">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#183D32] tracking-tight">
                How many social media accounts do you manage?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#183D32]/70">
                We will optimize your multi-account queue and publishing throughput.
              </p>
            </div>

            {/* Selectable Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {ACCOUNT_COUNTS.map((acc) => {
                const isSelected = selectedAccountCount === acc.id;
                return (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => setSelectedAccountCount(acc.id)}
                    className={`p-5 rounded-2xl border text-center transition-all duration-200 flex flex-col items-center justify-center ${
                      isSelected
                        ? 'bg-[#EBF7EE] border-[#183D32] shadow-sm ring-1 ring-[#183D32]'
                        : 'bg-white border-[#D9EBDD] hover:border-[#183D32]/40 shadow-xs'
                    }`}
                  >
                    <span className="text-2xl sm:text-3xl font-serif font-extrabold text-[#183D32]">
                      {acc.label}
                    </span>
                    <span className="text-xs font-semibold text-[#183D32]/60 mt-1">
                      accounts
                    </span>
                    <span className="text-[11px] text-[#183D32]/45 mt-2 line-clamp-1">
                      {acc.desc}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <div className="mt-8 pt-5 border-t border-[#E4EAE6] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#183D32]/60 hover:text-[#183D32] transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentStep(5)}
                  className="text-xs font-semibold text-[#183D32]/60 hover:text-[#183D32] px-3 py-2 transition"
                >
                  Skip
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(5)}
                  className="px-6 py-2.5 rounded-xl bg-[#B8F0C8] hover:bg-[#a6e6b8] text-[#183D32] font-semibold text-xs transition shadow-xs flex items-center gap-2"
                >
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STEP 5: SOCIAL MEDIA PLATFORMS                               */}
        {/* ============================================================ */}
        {currentStep === 5 && (
          <div className="w-full max-w-2xl">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#183D32] tracking-tight">
                Which social platforms do you want to manage?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#183D32]/70">
                Select all channels you publish to. You can connect OAuth anytime in your dashboard.
              </p>
            </div>

            {/* Selectable Platform Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {PLATFORMS.map((platform) => {
                const isSelected = selectedPlatforms.includes(platform.id);
                return (
                  <button
                    key={platform.id}
                    type="button"
                    onClick={() => togglePlatform(platform.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex items-center gap-3 ${
                      isSelected
                        ? 'bg-[#EBF7EE] border-[#183D32] shadow-xs ring-1 ring-[#183D32]'
                        : 'bg-white border-[#D9EBDD] hover:border-[#183D32]/40 shadow-xs'
                    }`}
                  >
                    <div className="h-8 w-8 rounded-xl bg-white border border-[#E4EAE6] flex items-center justify-center shrink-0 shadow-xs">
                      {platform.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-[#183D32] truncate">
                        {platform.name}
                      </div>
                    </div>
                    <div
                      className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#183D32] border-[#183D32] text-white'
                          : 'border-[#C4D9CD] bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Integration Notice */}
            <p className="mt-4 text-[11px] text-[#183D32]/50 text-center">
              Official OAuth permissions will be requested per account. Verified platforms are ready to publish immediately.
            </p>

            {/* Navigation Buttons */}
            <div className="mt-8 pt-5 border-t border-[#E4EAE6] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(4)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#183D32]/60 hover:text-[#183D32] transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentStep(6)}
                  className="text-xs font-semibold text-[#183D32]/60 hover:text-[#183D32] px-3 py-2 transition"
                >
                  Skip
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(6)}
                  className="px-6 py-2.5 rounded-xl bg-[#B8F0C8] hover:bg-[#a6e6b8] text-[#183D32] font-semibold text-xs transition shadow-xs flex items-center gap-2"
                >
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STEP 6: FINAL ONBOARDING SCREEN                              */}
        {/* ============================================================ */}
        {currentStep === 6 && (
          <div className="w-full max-w-2xl py-4 sm:py-6 text-center">
            {/* Success Icon */}
            <div className="mx-auto w-14 h-14 rounded-2xl bg-[#B8F0C8] text-[#183D32] flex items-center justify-center mb-5 shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            {/* Headline & Explanation */}
            <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#183D32] tracking-tight">
              Your content workflow starts here.
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#183D32]/75 max-w-lg mx-auto leading-relaxed">
              TrendPost AI helps you discover trending ideas, create content with AI, and publish across your connected social accounts from one workspace.
            </p>

            {/* Personalized Workspace Blueprint Card */}
            <div className="mt-8 p-6 sm:p-7 rounded-3xl bg-white border border-[#D9EBDD] shadow-lg shadow-[#183D32]/5 text-left">
              <div className="flex items-center justify-between pb-4 border-b border-[#E4EAE6]">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#183D32]/50">
                    WORKSPACE BLUEPRINT
                  </span>
                  <h3 className="text-base font-bold text-[#183D32] mt-0.5">
                    {USER_TYPES.find((t) => t.id === selectedUserType)?.title || 'Custom Creator'} • {selectedAccountCount} Accounts
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF7EE] text-[#183D32] text-xs font-semibold">
                  <Check className="w-3.5 h-3.5 text-emerald-600" /> Ready to Launch
                </div>
              </div>

              {/* Connected Target Channels */}
              <div className="py-4 border-b border-[#E4EAE6]">
                <p className="text-xs font-semibold text-[#183D32]/70 mb-2">
                  Target Channels Preset:
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedPlatforms.map((pid) => {
                    const p = PLATFORMS.find((item) => item.id === pid);
                    return (
                      <span
                        key={pid}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAFAF7] border border-[#E4EAE6] text-xs font-semibold text-[#183D32]"
                      >
                        {p?.icon}
                        <span>{p?.name || pid}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Two Core Workflows Highlighted */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {/* Workflow A */}
                <div className="p-3.5 rounded-xl bg-[#FAFAF7] border border-[#E4EAE6]">
                  <div className="flex items-center gap-2 mb-1.5 text-xs font-bold text-[#183D32]">
                    <UploadCloud className="w-4 h-4 text-emerald-600" />
                    <span>Workflow A: Publish Your Content</span>
                  </div>
                  <p className="text-[11px] text-[#183D32]/65 leading-relaxed">
                    Upload your videos/images, add captions, preview per platform, and publish or schedule across all accounts.
                  </p>
                </div>

                {/* Workflow B */}
                <div className="p-3.5 rounded-xl bg-[#FAFAF7] border border-[#E4EAE6]">
                  <div className="flex items-center gap-2 mb-1.5 text-xs font-bold text-[#183D32]">
                    <TrendingUp className="w-4 h-4 text-violet-600" />
                    <span>Workflow B: Discover Trends with AI</span>
                  </div>
                  <p className="text-[11px] text-[#183D32]/65 leading-relaxed">
                    Tap into live Google Trends velocity, generate high-performing hooks & captions, and distribute in one click.
                  </p>
                </div>
              </div>
            </div>

            {/* Launch Dashboard Button */}
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={handleFinishOnboarding}
                className="w-full sm:w-auto px-9 py-3.5 rounded-xl bg-[#B8F0C8] hover:bg-[#a6e6b8] text-[#183D32] font-semibold text-sm sm:text-base shadow-sm transition duration-200 flex items-center justify-center gap-2"
              >
                Open My Dashboard <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer Info */}
      <footer className="relative z-20 py-4 px-6 text-center text-[11px] text-[#183D32]/50 border-t border-[#E4EAE6] bg-[#FAFAF7]">
        TrendPost AI Architecture • Real OAuth & Persistent Background Worker Engine
      </footer>
    </div>
  );
}

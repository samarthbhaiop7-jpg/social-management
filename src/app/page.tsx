'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  TrendingUp,
  Wand2,
  Share2,
  Calendar,
  Sparkles,
  Check,
  CheckCircle2,
  Layers,
  Globe2,
  Clock,
  ShieldCheck,
  Zap,
} from 'lucide-react';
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
} from '@/components/icons/PlatformIcons';

// Custom Geometric Brand Logo Symbol
function TrendPostLogo({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="32" height="32" rx="9" fill="#183D32" />
      {/* Central Channel Hub */}
      <circle cx="16" cy="16" r="3.2" fill="#B8F0C8" />
      {/* Radiating Connected Platform Nodes */}
      <circle cx="8" cy="11" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
      <circle cx="24" cy="11" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
      <circle cx="8" cy="21" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
      <circle cx="24" cy="21" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
      {/* Subtle connection pathways */}
      <path
        d="M9.8 12.2L13.8 14.8M22.2 12.2L18.2 14.8M9.8 19.8L13.8 17.2M22.2 19.8L18.2 17.2"
        stroke="#B8F0C8"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface ConstellationIconItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  bg: string;
  border: string;
  leftPercent: number; // 0 to 100% horizontal placement
  topPercent: number; // 0 to 100% vertical placement
  boxSize: string; // Tailwind size classes (responsive)
  factorX: number; // parallax shift X intensity
  factorY: number; // parallax shift Y intensity
  rotateBase: number; // resting tilt in degrees
  rotateFactor: number; // parallax tilt intensity
  floatClass: string; // gentle idle animation
}

const HERO_CONSTELLATION_ITEMS: ConstellationIconItem[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    icon: <InstagramIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#E1306C]" />,
    bg: 'bg-white',
    border: 'border-[#FAD7E0] hover:border-[#E1306C]/40',
    leftPercent: 6,
    topPercent: 24,
    boxSize: 'w-8 h-8 sm:w-11 sm:h-11',
    factorX: 13,
    factorY: 10,
    rotateBase: -4,
    rotateFactor: 5,
    floatClass: 'animate-float-1',
  },
  {
    id: 'threads',
    name: 'Threads',
    icon: <ThreadsIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#183D32]" />,
    bg: 'bg-white',
    border: 'border-[#E4EAE6] hover:border-[#183D32]/40',
    leftPercent: 17,
    topPercent: 68,
    boxSize: 'w-7.5 h-7.5 sm:w-9.5 sm:h-9.5',
    factorX: -9,
    factorY: 11,
    rotateBase: 3,
    rotateFactor: -4,
    floatClass: 'animate-float-2',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: <TikTokIcon className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 text-black" />,
    bg: 'bg-white',
    border: 'border-[#E5E9E7] hover:border-black/30',
    leftPercent: 28,
    topPercent: 18,
    boxSize: 'w-8 h-8 sm:w-10 sm:h-10',
    factorX: 11,
    factorY: -8,
    rotateBase: -5,
    rotateFactor: 6,
    floatClass: 'animate-float-3',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: <YouTubeIcon className="w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 text-[#FF0000]" />,
    bg: 'bg-white',
    border: 'border-[#FDDCDC] hover:border-[#FF0000]/40',
    leftPercent: 40,
    topPercent: 66,
    boxSize: 'w-9 h-9 sm:w-12 sm:h-12',
    factorX: -10,
    factorY: 13,
    rotateBase: 4,
    rotateFactor: -4,
    floatClass: 'animate-float-1',
  },
  {
    id: 'bluesky',
    name: 'Bluesky',
    icon: <BlueskyIcon className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 text-[#1185FE]" />,
    bg: 'bg-white',
    border: 'border-[#D6EAFC] hover:border-[#1185FE]/40',
    leftPercent: 51,
    topPercent: 16,
    boxSize: 'w-7.5 h-7.5 sm:w-9.5 sm:h-9.5',
    factorX: 9,
    factorY: -10,
    rotateBase: -3,
    rotateFactor: 5,
    floatClass: 'animate-float-2',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: <LinkedInIcon className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 text-[#0A66C2]" />,
    bg: 'bg-white',
    border: 'border-[#D8E7F6] hover:border-[#0A66C2]/40',
    leftPercent: 62,
    topPercent: 64,
    boxSize: 'w-8 h-8 sm:w-10 sm:h-10',
    factorX: -11,
    factorY: 9,
    rotateBase: 3,
    rotateFactor: -5,
    floatClass: 'animate-float-3',
  },
  {
    id: 'x',
    name: 'X',
    icon: <TwitterIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#183D32]" />,
    bg: 'bg-white',
    border: 'border-[#E4EAE6] hover:border-[#183D32]/40',
    leftPercent: 73,
    topPercent: 20,
    boxSize: 'w-7.5 h-7.5 sm:w-9.5 sm:h-9.5',
    factorX: 10,
    factorY: -9,
    rotateBase: -4,
    rotateFactor: 4,
    floatClass: 'animate-float-1',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    icon: <PinterestIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#E60023]" />,
    bg: 'bg-white',
    border: 'border-[#FDDADB] hover:border-[#E60023]/40',
    leftPercent: 84,
    topPercent: 66,
    boxSize: 'w-8 h-8 sm:w-11 sm:h-11',
    factorX: -12,
    factorY: 11,
    rotateBase: 4,
    rotateFactor: -5,
    floatClass: 'animate-float-2',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: <FacebookIcon className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 text-[#1877F2]" />,
    bg: 'bg-white',
    border: 'border-[#DCE8F8] hover:border-[#1877F2]/40',
    leftPercent: 94,
    topPercent: 24,
    boxSize: 'w-7.5 h-7.5 sm:w-9.5 sm:h-9.5',
    factorX: 8,
    factorY: -11,
    rotateBase: -3,
    rotateFactor: 4,
    floatClass: 'animate-float-3',
  },
];

function HeroConstellation({ heroRef }: { heroRef: React.RefObject<HTMLDivElement | null> }) {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    let animId: number;

    const handleMouseMove = (e: MouseEvent) => {
      // Respect accessibility reduced-motion & touch-only devices
      if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !window.matchMedia('(pointer: fine)').matches
      ) {
        return;
      }

      const rect = heroEl.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const normX = (e.clientX - centerX) / (rect.width / 2);
      const normY = (e.clientY - centerY) / (rect.height / 2);

      targetPos.current = {
        x: Math.max(-1, Math.min(1, normX)),
        y: Math.max(-1, Math.min(1, normY)),
      };
    };

    const handleMouseLeave = () => {
      targetPos.current = { x: 0, y: 0 };
    };

    heroEl.addEventListener('mousemove', handleMouseMove);
    heroEl.addEventListener('mouseleave', handleMouseLeave);

    const updateMotion = () => {
      // Smooth spring lerp easing towards cursor target
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.08;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.08;

      HERO_CONSTELLATION_ITEMS.forEach((item, idx) => {
        const el = itemRefs.current[idx];
        if (el) {
          // Dynamic proximity weighting so icons closer to cursor react with slightly greater intensity
          const itemNormX = (item.leftPercent - 50) / 50;
          const dist = Math.hypot(currentPos.current.x - itemNormX, currentPos.current.y);
          const proximityWeight = 1 + Math.max(0, (1 - dist * 0.5) * 0.35);

          const shiftX = currentPos.current.x * item.factorX * proximityWeight;
          const shiftY = currentPos.current.y * item.factorY * proximityWeight;
          const rotation = item.rotateBase + currentPos.current.x * item.rotateFactor;

          el.style.transform = `translate3d(calc(-50% + ${shiftX.toFixed(2)}px), calc(-50% + ${shiftY.toFixed(2)}px), 0) rotate(${rotation.toFixed(2)}deg)`;
        }
      });

      animId = requestAnimationFrame(updateMotion);
    };

    animId = requestAnimationFrame(updateMotion);

    return () => {
      heroEl.removeEventListener('mousemove', handleMouseMove);
      heroEl.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animId);
    };
  }, [heroRef]);

  return (
    <div
      aria-label="Supported social media platforms"
      className="relative w-full max-w-xl sm:max-w-2xl mx-auto h-24 sm:h-32 my-3 sm:my-5 select-none pointer-events-none"
    >
      {HERO_CONSTELLATION_ITEMS.map((item, idx) => (
        <div
          key={item.id}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          className="absolute will-change-transform"
          style={{
            left: `${item.leftPercent}%`,
            top: `${item.topPercent}%`,
            transform: `translate3d(-50%, -50%, 0) rotate(${item.rotateBase}deg)`,
          }}
        >
          {/* Gentle continuous float wrapper */}
          <div className={`transition-transform duration-300 ${item.floatClass}`}>
            {/* Interactive tile badge */}
            <div
              className={`pointer-events-auto group relative cursor-pointer ${item.boxSize} ${item.bg} ${item.border} border rounded-2xl shadow-sm hover:shadow-lg flex items-center justify-center transition-all duration-200 ease-out hover:scale-115 hover:-translate-y-1.5`}
            >
              {item.icon}

              {/* Platform Name Tooltip */}
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-150 pointer-events-none z-30 transform group-hover:-translate-y-0.5">
                <span className="text-[10px] font-semibold tracking-tight bg-[#183D32] text-[#FAFAF7] px-2 py-0.5 rounded-full shadow-md whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function LandingPage() {
  const router = useRouter();

  // Navigation State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Email input state
  const [emailInput, setEmailInput] = useState('');

  // Hero Section Ref
  const heroRef = useRef<HTMLDivElement>(null);

  // Toggle Dropdown
  const handleDropdownToggle = (menu: string) => {
    setActiveDropdown((prev) => (prev === menu ? null : menu));
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('[data-dropdown-container]')) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Email form submit
  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      router.push(`/auth/signup?email=${encodeURIComponent(emailInput.trim())}`);
    } else {
      router.push('/auth/signup');
    }
  };

  // Customer Trust Wordmarks
  const customerWordmarks = [
    { name: 'NORTHSTAR', style: 'font-serif tracking-widest text-sm font-semibold' },
    { name: 'CROSSLIGHT', style: 'font-sans tracking-[0.25em] text-xs font-bold' },
    { name: 'ELEVEN OAKS', style: 'font-serif tracking-wider text-sm font-medium italic' },
    { name: 'VICE VERSA', style: 'font-mono tracking-widest text-xs font-semibold' },
    { name: 'FORM & FIELD', style: 'font-sans tracking-[0.2em] text-xs font-extrabold uppercase' },
    { name: 'GOODFORM', style: 'font-serif tracking-wider text-sm font-semibold' },
    { name: 'OPENFRAME', style: 'font-sans tracking-[0.18em] text-xs font-bold' },
    { name: 'DAYBREAK', style: 'font-mono tracking-widest text-xs font-semibold uppercase' },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#183D32] selection:bg-[#B8F0C8] selection:text-[#183D32] font-sans overflow-x-hidden">
      {/* 1. TOP NAVIGATION */}
      <header className="sticky top-0 z-50 bg-[#FAFAF7]/90 backdrop-blur-md border-b border-[#E4EAE6] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between" data-dropdown-container>
          {/* Left: Logo & Wordmark */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <TrendPostLogo className="w-8 h-8 group-hover:scale-105 transition-transform duration-200" />
            <span className="text-xl font-bold tracking-tight text-[#183D32]">
              TrendPost<span className="text-[#366A58] font-normal"> AI</span>
            </span>
          </Link>

          {/* Center: Dropdown Menus */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#183D32]/80">
            {/* Features Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => handleDropdownToggle('features')}
                className="inline-flex items-center gap-1.5 py-2 hover:text-[#183D32] transition-colors focus:outline-none"
              >
                <span>Features</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === 'features' ? 'rotate-180 text-[#183D32]' : 'text-[#183D32]/50'
                  }`}
                />
              </button>
              {activeDropdown === 'features' && (
                <div className="absolute top-full left-0 mt-2 w-64 rounded-2xl bg-white border border-[#E4EAE6] shadow-xl p-3 z-50 animate-in fade-in slide-in-from-top-2">
                  <Link
                    href="#features"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FAFAF7] transition group"
                  >
                    <TrendingUp className="w-4 h-4 text-[#183D32] mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-[#183D32]">Trend Discovery</div>
                      <div className="text-[11px] text-[#183D32]/60">Breakout momentum from Google Trends</div>
                    </div>
                  </Link>
                  <Link
                    href="#features"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FAFAF7] transition group"
                  >
                    <Wand2 className="w-4 h-4 text-[#183D32] mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-[#183D32]">AI Content Studio</div>
                      <div className="text-[11px] text-[#183D32]/60">Hooks, video scripts & native captions</div>
                    </div>
                  </Link>
                  <Link
                    href="#features"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FAFAF7] transition group"
                  >
                    <Share2 className="w-4 h-4 text-[#183D32] mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-[#183D32]">Publish Everywhere</div>
                      <div className="text-[11px] text-[#183D32]/60">Dispatch to multiple accounts at once</div>
                    </div>
                  </Link>
                  <Link
                    href="#features"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FAFAF7] transition group"
                  >
                    <Calendar className="w-4 h-4 text-[#183D32] mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-[#183D32]">Smart Scheduling</div>
                      <div className="text-[11px] text-[#183D32]/60">Persistent queue & timezone calendar</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Integrations Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => handleDropdownToggle('integrations')}
                className="inline-flex items-center gap-1.5 py-2 hover:text-[#183D32] transition-colors focus:outline-none"
              >
                <span>Integrations</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === 'integrations' ? 'rotate-180 text-[#183D32]' : 'text-[#183D32]/50'
                  }`}
                />
              </button>
              {activeDropdown === 'integrations' && (
                <div className="absolute top-full left-0 mt-2 w-72 rounded-2xl bg-white border border-[#E4EAE6] shadow-xl p-3 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#183D32]/40">
                    Connected Networks
                  </div>
                  <Link
                    href="#integrations"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between p-2 rounded-xl hover:bg-[#FAFAF7] transition text-xs text-[#183D32]"
                  >
                    <span className="flex items-center gap-2">
                      <InstagramIcon className="w-4 h-4 text-[#E1306C]" /> Instagram Reels & Feed
                    </span>
                    <span className="text-[10px] font-mono text-[#366A58] bg-[#D9E8DF] px-1.5 py-0.5 rounded">OAuth 2.0</span>
                  </Link>
                  <Link
                    href="#integrations"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between p-2 rounded-xl hover:bg-[#FAFAF7] transition text-xs text-[#183D32]"
                  >
                    <span className="flex items-center gap-2">
                      <YouTubeIcon className="w-4 h-4 text-[#FF0000]" /> YouTube Shorts & 4K
                    </span>
                    <span className="text-[10px] font-mono text-[#366A58] bg-[#D9E8DF] px-1.5 py-0.5 rounded">v3 API</span>
                  </Link>
                  <Link
                    href="#integrations"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between p-2 rounded-xl hover:bg-[#FAFAF7] transition text-xs text-[#183D32]"
                  >
                    <span className="flex items-center gap-2">
                      <TwitterIcon className="w-4 h-4 text-[#183D32]" /> X / Twitter API v2
                    </span>
                    <span className="text-[10px] font-mono text-[#366A58] bg-[#D9E8DF] px-1.5 py-0.5 rounded">PKCE</span>
                  </Link>
                  <Link
                    href="#integrations"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between p-2 rounded-xl hover:bg-[#FAFAF7] transition text-xs text-[#183D32]"
                  >
                    <span className="flex items-center gap-2">
                      <LinkedInIcon className="w-4 h-4 text-[#0A66C2]" /> LinkedIn Pages & Profiles
                    </span>
                    <span className="text-[10px] font-mono text-[#366A58] bg-[#D9E8DF] px-1.5 py-0.5 rounded">UGC</span>
                  </Link>
                </div>
              )}
            </div>

            {/* AI Studio Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => handleDropdownToggle('studio')}
                className="inline-flex items-center gap-1.5 py-2 hover:text-[#183D32] transition-colors focus:outline-none"
              >
                <span>AI Studio</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === 'studio' ? 'rotate-180 text-[#183D32]' : 'text-[#183D32]/50'
                  }`}
                />
              </button>
              {activeDropdown === 'studio' && (
                <div className="absolute top-full left-0 mt-2 w-64 rounded-2xl bg-white border border-[#E4EAE6] shadow-xl p-3 z-50 animate-in fade-in slide-in-from-top-2">
                  <Link
                    href="/dashboard/studio"
                    onClick={() => setActiveDropdown(null)}
                    className="block p-2 rounded-xl hover:bg-[#FAFAF7] transition text-xs text-[#183D32]"
                  >
                    <div className="font-semibold">Short-Video Scripts</div>
                    <div className="text-[11px] text-[#183D32]/60">Timestamps, hooks & B-roll visual cues</div>
                  </Link>
                  <Link
                    href="/dashboard/studio"
                    onClick={() => setActiveDropdown(null)}
                    className="block p-2 rounded-xl hover:bg-[#FAFAF7] transition text-xs text-[#183D32]"
                  >
                    <div className="font-semibold">Multi-Language Synthesis</div>
                    <div className="text-[11px] text-[#183D32]/60">English, Hindi & international regional formats</div>
                  </Link>
                  <Link
                    href="/dashboard/brand-kit"
                    onClick={() => setActiveDropdown(null)}
                    className="block p-2 rounded-xl hover:bg-[#FAFAF7] transition text-xs text-[#183D32]"
                  >
                    <div className="font-semibold">Brand Voice Injection</div>
                    <div className="text-[11px] text-[#183D32]/60">Align AI output with your brand identity</div>
                  </Link>
                </div>
              )}
            </div>

            {/* Resources Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => handleDropdownToggle('resources')}
                className="inline-flex items-center gap-1.5 py-2 hover:text-[#183D32] transition-colors focus:outline-none"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === 'resources' ? 'rotate-180 text-[#183D32]' : 'text-[#183D32]/50'
                  }`}
                />
              </button>
              {activeDropdown === 'resources' && (
                <div className="absolute top-full left-0 mt-2 w-60 rounded-2xl bg-white border border-[#E4EAE6] shadow-xl p-3 z-50 animate-in fade-in slide-in-from-top-2">
                  <a
                    href="#faq"
                    onClick={() => setActiveDropdown(null)}
                    className="block p-2 rounded-xl hover:bg-[#FAFAF7] transition text-xs text-[#183D32]"
                  >
                    <div className="font-semibold">Frequently Asked Questions</div>
                    <div className="text-[11px] text-[#183D32]/60">Answers on quotas, security & OAuth</div>
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="block p-2 rounded-xl hover:bg-[#FAFAF7] transition text-xs text-[#183D32]"
                  >
                    <div className="font-semibold">API Documentation</div>
                    <div className="text-[11px] text-[#183D32]/60">Publishing endpoint reference</div>
                  </a>
                </div>
              )}
            </div>

            <Link href="#pricing" className="hover:text-[#183D32] transition-colors">
              Pricing
            </Link>
          </nav>

          {/* Right: Auth Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/auth/login"
              className="text-xs font-semibold px-4 py-2.5 rounded-full border border-[#183D32]/20 text-[#183D32] hover:bg-[#183D32]/5 transition"
            >
              Log in
            </Link>
            <Link
              href="/auth/signup"
              className="text-xs font-semibold px-5 py-2.5 rounded-full bg-[#B8F0C8] hover:bg-[#a5e8b7] text-[#183D32] shadow-sm hover:shadow transition-all duration-200"
            >
              Get started free
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[#183D32] hover:bg-[#E4EAE6] transition"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Slide-down Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E4EAE6] bg-[#FAFAF7] px-6 py-6 space-y-4 animate-in fade-in">
            <nav className="flex flex-col space-y-3 text-sm font-semibold text-[#183D32]">
              <Link href="#features" onClick={() => setMobileMenuOpen(false)}>
                Features
              </Link>
              <Link href="#integrations" onClick={() => setMobileMenuOpen(false)}>
                Integrations
              </Link>
              <Link href="/dashboard/studio" onClick={() => setMobileMenuOpen(false)}>
                AI Studio
              </Link>
              <Link href="#pricing" onClick={() => setMobileMenuOpen(false)}>
                Pricing
              </Link>
              <Link href="#faq" onClick={() => setMobileMenuOpen(false)}>
                FAQ
              </Link>
            </nav>
            <div className="pt-4 border-t border-[#E4EAE6] flex flex-col gap-2.5">
              <Link
                href="/auth/login"
                className="w-full text-center py-2.5 rounded-full border border-[#183D32]/20 text-xs font-semibold text-[#183D32]"
              >
                Log in
              </Link>
              <Link
                href="/auth/signup"
                className="w-full text-center py-2.5 rounded-full bg-[#B8F0C8] text-xs font-semibold text-[#183D32]"
              >
                Get started free
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* 2. ANIMATED ANNOUNCEMENT TICKER (Dark Forest Green Strip) */}
      <div className="bg-[#183D32] text-[#B8F0C8] overflow-hidden py-2 select-none border-y border-[#122E26]">
        {/* Track A: Moves Left */}
        <div className="flex whitespace-nowrap overflow-hidden text-[11px] font-mono tracking-wider font-semibold">
          <div className="animate-ticker-left pause-hover flex items-center shrink-0">
            <span className="mx-6">INTRODUCING TRENDPOST AI</span>
            <span className="text-[#366A58]">•</span>
            <span className="mx-6">ONE WORKSPACE, EVERY CHANNEL</span>
            <span className="text-[#366A58]">•</span>
            <span className="mx-6">DISCOVER WHAT&apos;S TRENDING</span>
            <span className="text-[#366A58]">•</span>
            <span className="mx-6">INSTANT MULTI-ACCOUNT DISPATCH</span>
            <span className="text-[#366A58]">•</span>
          </div>
          <div className="animate-ticker-left pause-hover flex items-center shrink-0" aria-hidden="true">
            <span className="mx-6">INTRODUCING TRENDPOST AI</span>
            <span className="text-[#366A58]">•</span>
            <span className="mx-6">ONE WORKSPACE, EVERY CHANNEL</span>
            <span className="text-[#366A58]">•</span>
            <span className="mx-6">DISCOVER WHAT&apos;S TRENDING</span>
            <span className="text-[#366A58]">•</span>
            <span className="mx-6">INSTANT MULTI-ACCOUNT DISPATCH</span>
            <span className="text-[#366A58]">•</span>
          </div>
        </div>

        {/* Track B: Moves Right (Opposite Direction) */}
        <div className="flex whitespace-nowrap overflow-hidden text-[11px] font-mono tracking-wider font-semibold mt-1 opacity-90">
          <div className="animate-ticker-right pause-hover flex items-center shrink-0">
            <span className="mx-6 text-white/90">AI CONTENT STUDIO</span>
            <span className="text-[#366A58]">•</span>
            <span className="mx-6 text-white/90">SMART PUBLISHING</span>
            <span className="text-[#366A58]">•</span>
            <span className="mx-6 text-white/90">YOUR NEXT GREAT POST STARTS HERE</span>
            <span className="text-[#366A58]">•</span>
            <span className="mx-6 text-white/90">GOOGLE TRENDS REAL-TIME MOMENTUM</span>
            <span className="text-[#366A58]">•</span>
          </div>
          <div className="animate-ticker-right pause-hover flex items-center shrink-0" aria-hidden="true">
            <span className="mx-6 text-white/90">AI CONTENT STUDIO</span>
            <span className="text-[#366A58]">•</span>
            <span className="mx-6 text-white/90">SMART PUBLISHING</span>
            <span className="text-[#366A58]">•</span>
            <span className="mx-6 text-white/90">YOUR NEXT GREAT POST STARTS HERE</span>
            <span className="text-[#366A58]">•</span>
            <span className="mx-6 text-white/90">GOOGLE TRENDS REAL-TIME MOMENTUM</span>
            <span className="text-[#366A58]">•</span>
          </div>
        </div>
      </div>

      {/* 3. MAIN HERO: THE SIGNATURE INTERACTIVE FEATURE */}
      <section
        ref={heroRef}
        className="relative pt-24 pb-28 sm:pt-32 sm:pb-36 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center overflow-hidden"
      >
        {/* Central Clean Reading Area */}
        <div className="relative z-10 max-w-3xl mx-auto">
          {/* Confident Two-line Editorial Headline */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif font-extrabold tracking-tight text-[#183D32] leading-[1.05]">
            Your ideas. <br />
            Everywhere.
          </h1>

          {/* Interactive Constellation of Social Media Icons between Headline & Subtitle */}
          <HeroConstellation heroRef={heroRef} />

          {/* Subtitle */}
          <p className="mt-2 sm:mt-3 text-lg sm:text-xl text-[#183D32]/80 max-w-xl mx-auto leading-relaxed font-normal">
            Discover trends, create content with AI, and publish across your social channels — all from one workspace.
          </p>

          {/* Elegant Pill-Shaped Signup Form */}
          <form
            onSubmit={handleEmailSubmit}
            className="mt-10 max-w-lg mx-auto p-1.5 rounded-full bg-white border border-[#D4DED7] shadow-lg shadow-[#183D32]/5 flex items-center justify-between transition-all focus-within:border-[#183D32] focus-within:ring-2 focus-within:ring-[#B8F0C8]"
          >
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Enter your work email..."
              className="w-full pl-6 pr-4 py-3 text-sm text-[#183D32] placeholder:text-[#183D32]/40 bg-transparent border-none focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 px-6 sm:px-7 py-3 rounded-full bg-[#B8F0C8] hover:bg-[#a6e6b8] text-[#183D32] font-semibold text-xs sm:text-sm transition-all duration-200 shadow-sm"
            >
              Get started free
            </button>
          </form>

          {/* Muted Subtitle Note */}
          <p className="mt-4 text-xs text-[#183D32]/55 font-medium">
            Your content workflow starts here. No credit card required.
          </p>
        </div>
      </section>

      {/* 4. CUSTOMER TRUST STRIP WITH MOVING WORDMARKS */}
      <section className="py-14 border-y border-[#E4EAE6] bg-[#FAFAF7] relative overflow-hidden">
        {/* Soft edge fade overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#FAFAF7] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#FAFAF7] to-transparent z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#183D32]/60 mb-8">
            Built for creators, teams, and ambitious brands
          </p>

          {/* Continuous Infinite Wordmark Marquee */}
          <div className="flex whitespace-nowrap overflow-hidden select-none">
            <div className="animate-marquee-logos pause-hover flex items-center gap-14 sm:gap-20 shrink-0 text-[#183D32]/70">
              {customerWordmarks.map((brand, i) => (
                <span key={`a-${i}`} className={`${brand.style} hover:text-[#183D32] transition-colors`}>
                  {brand.name}
                </span>
              ))}
            </div>
            <div className="animate-marquee-logos pause-hover flex items-center gap-14 sm:gap-20 shrink-0 text-[#183D32]/70" aria-hidden="true">
              {customerWordmarks.map((brand, i) => (
                <span key={`b-${i}`} className={`${brand.style} hover:text-[#183D32] transition-colors`}>
                  {brand.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURE SHOWCASE: "Everything moves together" */}
      <section id="features" className="py-24 sm:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#183D32] tracking-tight">
            Everything moves together.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#183D32]/75 leading-relaxed">
            From the first spark of an idea to the final published post.
          </p>
        </div>

        {/* Four Column Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* CARD 1: Trend Discovery (Pale Peach) */}
          <div className="rounded-3xl border border-[#E4EAE6] bg-white p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-200 shadow-sm">
            <div>
              {/* Custom Mini Interface Illustration */}
              <div className="rounded-2xl bg-[#FDF2EC] p-4 h-48 border border-[#F8E2D6] flex flex-col justify-between mb-6 overflow-hidden">
                <div className="flex items-center justify-between bg-white/90 p-2 rounded-xl border border-[#F8E2D6] shadow-2xs">
                  <span className="text-[10px] font-mono font-bold text-[#183D32]">Niche: Tech & AI</span>
                  <span className="text-[9px] font-semibold text-[#183D32] bg-[#B8F0C8] px-1.5 py-0.5 rounded">
                    +340% Breakout
                  </span>
                </div>

                {/* Miniature rising graph */}
                <div className="relative py-2">
                  <svg viewBox="0 0 100 40" className="w-full h-16 stroke-[#183D32]" fill="none" strokeWidth="2.5">
                    <path
                      d="M 5 32 Q 25 30 40 22 T 75 14 T 95 6"
                      strokeLinecap="round"
                    />
                    <circle cx="95" cy="6" r="3" fill="#183D32" />
                  </svg>
                  <div className="text-[9px] font-mono text-[#183D32]/70 mt-1 flex justify-between">
                    <span>Google Trends</span>
                    <span className="font-bold text-[#183D32]">Velocity Index</span>
                  </div>
                </div>

                <div className="flex gap-1.5">
                  <span className="text-[9px] bg-white/90 px-2 py-0.5 rounded-full border border-[#F8E2D6] text-[#183D32]">
                    #AIAgents
                  </span>
                  <span className="text-[9px] bg-white/90 px-2 py-0.5 rounded-full border border-[#F8E2D6] text-[#183D32]">
                    #WorkflowSaaS
                  </span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-[#183D32]">Find your next big idea</h3>
              <p className="mt-2 text-xs sm:text-sm text-[#183D32]/70 leading-relaxed">
                Explore emerging topics and turn relevant trends into content opportunities.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E4EAE6]/70">
              <Link
                href="/dashboard/trends"
                className="text-xs font-semibold text-[#183D32] hover:text-[#366A58] inline-flex items-center gap-1 group"
              >
                Explore Trends <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* CARD 2: AI Content Studio (Soft Lavender) */}
          <div className="rounded-3xl border border-[#E4EAE6] bg-white p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-200 shadow-sm">
            <div>
              {/* Custom Mini Interface Illustration */}
              <div className="rounded-2xl bg-[#F3EFFF] p-4 h-48 border border-[#E8DEFD] flex flex-col justify-between mb-6 overflow-hidden">
                <div className="flex items-center justify-between border-b border-[#E8DEFD] pb-2">
                  <span className="text-[10px] font-bold text-[#183D32] flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#6B46C1]" /> Hook Generator
                  </span>
                  <span className="text-[9px] font-mono text-[#6B46C1] bg-white px-2 py-0.5 rounded">60s Reel</span>
                </div>

                <div className="bg-white/90 p-2.5 rounded-xl border border-[#E8DEFD] shadow-2xs space-y-1">
                  <div className="text-[10px] font-bold text-[#183D32]">Opening Scene (0:00 - 0:03)</div>
                  <div className="text-[9px] text-[#183D32]/75 leading-tight font-serif italic">
                    &quot;99% of creators do manual distribution. Here is how agents publish everywhere in 90s.&quot;
                  </div>
                </div>

                <div className="flex items-center justify-between text-[9px] text-[#183D32]/70 bg-white/70 px-2 py-1 rounded-lg">
                  <span>Languages: EN + हिंदी</span>
                  <span className="font-semibold text-[#183D32]">Visual B-roll Ready ✓</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-[#183D32]">Create with AI</h3>
              <p className="mt-2 text-xs sm:text-sm text-[#183D32]/70 leading-relaxed">
                Generate hooks, scripts, captions, and creative concepts in one place.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E4EAE6]/70">
              <Link
                href="/dashboard/studio"
                className="text-xs font-semibold text-[#183D32] hover:text-[#366A58] inline-flex items-center gap-1 group"
              >
                Open Studio <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* CARD 3: Publish Everywhere (Pale Blue) */}
          <div className="rounded-3xl border border-[#E4EAE6] bg-white p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-200 shadow-sm">
            <div>
              {/* Custom Mini Interface Illustration */}
              <div className="rounded-2xl bg-[#EBF4FE] p-4 h-48 border border-[#D3E5FD] flex flex-col justify-between mb-6 overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#183D32]">Universal Composer</span>
                  <span className="text-[9px] font-semibold text-[#183D32] bg-[#B8F0C8] px-2 py-0.5 rounded">
                    4 Channels Ready
                  </span>
                </div>

                {/* Central item branching out */}
                <div className="flex items-center justify-center gap-2 py-2">
                  <div className="p-2 rounded-xl bg-white border border-[#D3E5FD] shadow-xs">
                    <span className="text-xs font-bold text-[#183D32]">Content Draft</span>
                  </div>
                  <span className="text-[#183D32]/40 text-xs">→</span>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1 bg-white px-2 py-0.5 rounded text-[9px] font-semibold text-[#183D32]">
                      <InstagramIcon className="w-2.5 h-2.5 text-[#E1306C]" /> Reels
                    </div>
                    <div className="flex items-center gap-1 bg-white px-2 py-0.5 rounded text-[9px] font-semibold text-[#183D32]">
                      <TwitterIcon className="w-2.5 h-2.5 text-[#183D32]" /> X Post
                    </div>
                    <div className="flex items-center gap-1 bg-white px-2 py-0.5 rounded text-[9px] font-semibold text-[#183D32]">
                      <LinkedInIcon className="w-2.5 h-2.5 text-[#0A66C2]" /> LinkedIn
                    </div>
                  </div>
                </div>

                <div className="text-[9px] text-center font-mono text-[#183D32]/70 bg-white/70 py-1 rounded">
                  Idempotent Asynchronous Dispatch
                </div>
              </div>

              <h3 className="text-lg font-bold text-[#183D32]">One post. Many channels.</h3>
              <p className="mt-2 text-xs sm:text-sm text-[#183D32]/70 leading-relaxed">
                Prepare your content and publish to multiple connected accounts.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E4EAE6]/70">
              <Link
                href="/dashboard/composer"
                className="text-xs font-semibold text-[#183D32] hover:text-[#366A58] inline-flex items-center gap-1 group"
              >
                Try Composer <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* CARD 4: Smart Scheduling (Mint Green) */}
          <div className="rounded-3xl border border-[#E4EAE6] bg-white p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-200 shadow-sm">
            <div>
              {/* Custom Mini Interface Illustration */}
              <div className="rounded-2xl bg-[#EAF7EE] p-4 h-48 border border-[#D5EFE0] flex flex-col justify-between mb-6 overflow-hidden">
                <div className="flex items-center justify-between border-b border-[#D5EFE0] pb-1.5">
                  <span className="text-[10px] font-bold text-[#183D32] flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#366A58]" /> Publishing Calendar
                  </span>
                  <span className="text-[9px] font-mono text-[#183D32]/70">UTC-4</span>
                </div>

                {/* Calendar Schedule Grid */}
                <div className="space-y-1.5 py-1">
                  <div className="flex items-center justify-between bg-white/90 p-1.5 rounded-lg border border-[#D5EFE0] text-[9px]">
                    <span className="font-mono text-[#366A58] font-bold">Today, 2:30 PM</span>
                    <span className="text-[#183D32] truncate max-w-[90px]">AI Workflow Breakdown</span>
                    <span className="text-emerald-700 font-semibold bg-[#B8F0C8] px-1 rounded">Queued</span>
                  </div>
                  <div className="flex items-center justify-between bg-white/90 p-1.5 rounded-lg border border-[#D5EFE0] text-[9px]">
                    <span className="font-mono text-[#366A58] font-bold">Tomorrow, 9:00 AM</span>
                    <span className="text-[#183D32] truncate max-w-[90px]">Creator Tech Stack 2026</span>
                    <span className="text-emerald-700 font-semibold bg-[#B8F0C8] px-1 rounded">Queued</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[9px] text-[#183D32]/70 bg-white/70 px-2 py-1 rounded-lg">
                  <span>Persistent Cron Engine</span>
                  <span className="font-semibold text-[#183D32]">Browser-Free Active</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-[#183D32]">Stay consistently visible</h3>
              <p className="mt-2 text-xs sm:text-sm text-[#183D32]/70 leading-relaxed">
                Organize your publishing calendar and manage scheduled posts.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E4EAE6]/70">
              <Link
                href="/dashboard/calendar"
                className="text-xs font-semibold text-[#183D32] hover:text-[#366A58] inline-flex items-center gap-1 group"
              >
                View Calendar <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTEGRATIONS SECTION */}
      <section id="integrations" className="py-24 border-t border-[#E4EAE6] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#183D32] tracking-tight">
              Your channels. One workflow.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#183D32]/75 leading-relaxed">
              Bring your connected accounts into one workspace and manage your publishing workflow from a single place.
            </p>
          </div>

          {/* 9 Social Platform Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              {
                name: 'Instagram',
                icon: <InstagramIcon className="w-6 h-6 text-[#E1306C]" />,
                capability: 'Reels, Carousels & Analytics',
                note: 'Official Meta Graph API integration with native video processing.',
              },
              {
                name: 'Facebook Pages',
                icon: <FacebookIcon className="w-6 h-6 text-[#1877F2]" />,
                capability: 'Business Page Publishing',
                note: 'Distribute videos and brand announcements to community feeds.',
              },
              {
                name: 'YouTube',
                icon: <YouTubeIcon className="w-6 h-6 text-[#FF0000]" />,
                capability: 'Shorts & Long-Form Video',
                note: 'Google Cloud OAuth 2.0 direct video pipeline with quota safety.',
              },
              {
                name: 'TikTok',
                icon: <TikTokIcon className="w-6 h-6 text-[#000000]" />,
                capability: 'Content Posting API',
                note: 'Upload vertical short-form creatives directly to verified creator accounts.',
              },
              {
                name: 'LinkedIn',
                icon: <LinkedInIcon className="w-6 h-6 text-[#0A66C2]" />,
                capability: 'Thought Leadership & Pages',
                note: 'UGC and organization share endpoints for professional distribution.',
              },
              {
                name: 'X (Twitter)',
                icon: <TwitterIcon className="w-6 h-6 text-[#183D32]" />,
                capability: 'Tweets, Threads & Media',
                note: 'X API v2 with PKCE security and 280-character validation.',
              },
              {
                name: 'Pinterest',
                icon: <PinterestIcon className="w-6 h-6 text-[#E60023]" />,
                capability: 'Pins & Destination Boards',
                note: 'API v5 high-resolution media upload with custom click links.',
              },
              {
                name: 'Threads',
                icon: <ThreadsIcon className="w-6 h-6 text-[#183D32]" />,
                capability: 'Text Updates & Media Links',
                note: 'Direct text distribution with native cross-platform synchronization.',
              },
              {
                name: 'Bluesky',
                icon: <BlueskyIcon className="w-6 h-6 text-[#1185FE]" />,
                capability: 'AT Protocol Federation',
                note: 'Decentralized social posting to connected AT Protocol profiles.',
              },
            ].map((platform) => (
              <div
                key={platform.name}
                className="p-6 rounded-2xl bg-[#FAFAF7] border border-[#E4EAE6] hover:border-[#183D32]/30 hover:bg-white transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-white border border-[#E4EAE6] shadow-2xs">
                      {platform.icon}
                    </div>
                    <span className="text-[10px] font-mono font-semibold text-[#183D32]/70 bg-[#D9E8DF] px-2 py-0.5 rounded-full">
                      OAuth 2.0
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#183D32]">{platform.name}</h3>
                  <div className="text-xs font-semibold text-[#366A58] mt-0.5">
                    {platform.capability}
                  </div>
                  <p className="mt-2 text-xs text-[#183D32]/65 leading-relaxed">
                    {platform.note}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#E4EAE6] flex items-center justify-between text-[11px] text-[#183D32]/50">
                  <span>AES-256 Token Encryption</span>
                  <Link href="/dashboard/accounts" className="text-[#183D32] font-semibold hover:underline">
                    Connect →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SECONDARY CALL-TO-ACTION (Soft Mint Background) */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-[#D9E8DF] border border-[#C5D9CD] p-8 sm:p-14 lg:p-20 text-center relative overflow-hidden">
          {/* Subtle decorative branching illustration */}
          <div className="max-w-2xl mx-auto relative z-10">
            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#183D32] tracking-tight">
              Ready to make more of every post?
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#183D32]/80 leading-relaxed font-normal">
              Spend less time switching between platforms and more time creating content worth sharing.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/auth/signup"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#183D32] hover:bg-[#122e26] text-white font-semibold text-sm transition-all duration-200 shadow-sm"
              >
                Get started free
              </Link>
              <Link
                href="#features"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white hover:bg-[#FAFAF7] text-[#183D32] border border-[#183D32]/20 font-semibold text-sm transition-all duration-200"
              >
                Explore features
              </Link>
            </div>

            <p className="mt-4 text-xs text-[#183D32]/60">
              Free plan includes 3 accounts & 30 published posts per month.
            </p>
          </div>
        </div>
      </section>

      {/* 8. PRICING SECTION */}
      <section id="pricing" className="py-20 border-t border-[#E4EAE6] bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#183D32] tracking-tight">
              Simple, transparent plans.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#183D32]/75 leading-relaxed">
              Scale your social publishing without unpredictable fees or per-user lock-ins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <div className="rounded-3xl bg-white border border-[#E4EAE6] p-8 flex flex-col justify-between shadow-2xs">
              <div>
                <h3 className="text-lg font-bold text-[#183D32]">Starter</h3>
                <p className="text-xs text-[#183D32]/65 mt-1">For creators building initial momentum.</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#183D32]">$0</span>
                  <span className="text-xs text-[#183D32]/50">/month</span>
                </div>
                <ul className="mt-6 space-y-3 text-xs text-[#183D32]/80">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#366A58]" /> 3 Connected Social Accounts
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#366A58]" /> 30 Published Posts / Month
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#366A58]" /> 50 AI Text Generations
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#366A58]" /> Google Trends Velocity
                  </li>
                </ul>
              </div>
              <Link
                href="/auth/signup"
                className="mt-8 block w-full py-2.5 rounded-full border border-[#183D32]/20 hover:bg-[#FAFAF7] text-center text-xs font-semibold text-[#183D32] transition"
              >
                Start free
              </Link>
            </div>

            {/* Pro Creator */}
            <div className="rounded-3xl bg-white border-2 border-[#183D32] p-8 flex flex-col justify-between shadow-md relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#B8F0C8] text-[#183D32] text-[10px] font-bold uppercase tracking-wider">
                Most Popular
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#183D32]">Pro Creator</h3>
                <p className="text-xs text-[#183D32]/65 mt-1">For active creators and personal brands.</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#183D32]">$29</span>
                  <span className="text-xs text-[#183D32]/50">/month</span>
                </div>
                <ul className="mt-6 space-y-3 text-xs text-[#183D32]/90">
                  <li className="flex items-center gap-2 font-medium">
                    <Check className="w-4 h-4 text-[#183D32]" /> 25 Connected Social Accounts
                  </li>
                  <li className="flex items-center gap-2 font-medium">
                    <Check className="w-4 h-4 text-[#183D32]" /> 500 Published Posts / Month
                  </li>
                  <li className="flex items-center gap-2 font-medium">
                    <Check className="w-4 h-4 text-[#183D32]" /> 300 AI Generations (Scripts & Tags)
                  </li>
                  <li className="flex items-center gap-2 font-medium">
                    <Check className="w-4 h-4 text-[#183D32]" /> Persistent Queue & Retry Workers
                  </li>
                  <li className="flex items-center gap-2 font-medium">
                    <Check className="w-4 h-4 text-[#183D32]" /> Custom Brand Voice Persona
                  </li>
                </ul>
              </div>
              <Link
                href="/auth/signup?plan=pro"
                className="mt-8 block w-full py-2.5 rounded-full bg-[#B8F0C8] hover:bg-[#a6e6b8] text-center text-xs font-semibold text-[#183D32] transition shadow-xs"
              >
                Start 14-day trial
              </Link>
            </div>

            {/* Agency */}
            <div className="rounded-3xl bg-white border border-[#E4EAE6] p-8 flex flex-col justify-between shadow-2xs">
              <div>
                <h3 className="text-lg font-bold text-[#183D32]">Agency</h3>
                <p className="text-xs text-[#183D32]/65 mt-1">For marketing agencies & multi-client teams.</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#183D32]">$89</span>
                  <span className="text-xs text-[#183D32]/50">/month</span>
                </div>
                <ul className="mt-6 space-y-3 text-xs text-[#183D32]/80">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#366A58]" /> 100+ Connected Accounts
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#366A58]" /> Unlimited Posts & Queued Delivery
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#366A58]" /> Multi-Workspace Client Isolation
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#366A58]" /> Content Approval Sign-Off Flow
                  </li>
                </ul>
              </div>
              <Link
                href="/auth/signup?plan=agency"
                className="mt-8 block w-full py-2.5 rounded-full border border-[#183D32]/20 hover:bg-[#FAFAF7] text-center text-xs font-semibold text-[#183D32] transition"
              >
                Get Agency Access
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section id="faq" className="py-20 border-t border-[#E4EAE6] bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-extrabold text-[#183D32]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'How does TrendPost AI discover trending topics?',
                a: 'We monitor Google Trends velocity metrics and related query spikes across 12+ industry categories (tech, finance, real estate, fitness, business, etc.) to detect breakout topics before saturation.',
              },
              {
                q: 'Are my social media passwords stored on your servers?',
                a: 'Never. TrendPost AI strictly utilizes official OAuth 2.0 authorization flows. You grant publishing permissions through the official platform login screen, and we store encrypted access tokens server-side using AES-256-GCM.',
              },
              {
                q: 'Can I connect multiple accounts from the same platform?',
                a: 'Yes. Whether you manage 2 personal profiles or 100 client accounts, our multi-account architecture isolates permissions, rate limits, and publishing queues cleanly.',
              },
              {
                q: 'What languages does the AI Studio support?',
                a: 'We natively generate hooks, scene-by-scene video scripts, and platform captions in both English and Hindi (हिंदी), with an architecture supporting expanded international languages.',
              },
            ].map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-[#E4EAE6] p-6 bg-[#FAFAF7]">
                <h3 className="text-sm font-bold text-[#183D32]">{faq.q}</h3>
                <p className="mt-2 text-xs sm:text-sm text-[#183D32]/75 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="border-t border-[#E4EAE6] bg-[#FAFAF7] text-[#183D32] py-14 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-[#E4EAE6]">
            {/* Col 1: Brand Info */}
            <div className="col-span-2 space-y-3">
              <Link href="/" className="flex items-center gap-2">
                <TrendPostLogo className="w-7 h-7" />
                <span className="text-base font-bold text-[#183D32]">TrendPost AI</span>
              </Link>
              <p className="text-xs text-[#183D32]/65 max-w-sm leading-relaxed">
                The intelligent social media command center for creators and agencies. Discover what&apos;s trending, generate with AI, and publish to every channel simultaneously.
              </p>
              <div className="pt-2 text-[11px] font-mono text-[#366A58]">
                Protected by AES-256-GCM Token Encryption
              </div>
            </div>

            {/* Col 2: Product */}
            <div className="space-y-2.5">
              <div className="font-bold text-[#183D32] text-xs">Product</div>
              <ul className="space-y-1.5 text-[#183D32]/70">
                <li><Link href="/dashboard" className="hover:text-[#183D32]">Dashboard</Link></li>
                <li><Link href="/dashboard/composer" className="hover:text-[#183D32]">Content Composer</Link></li>
                <li><Link href="/dashboard/trends" className="hover:text-[#183D32]">Trend Discovery</Link></li>
                <li><Link href="/dashboard/studio" className="hover:text-[#183D32]">AI Content Studio</Link></li>
                <li><Link href="/dashboard/calendar" className="hover:text-[#183D32]">Publishing Calendar</Link></li>
              </ul>
            </div>

            {/* Col 3: Integrations */}
            <div className="space-y-2.5">
              <div className="font-bold text-[#183D32] text-xs">Integrations</div>
              <ul className="space-y-1.5 text-[#183D32]/70">
                <li><Link href="/dashboard/accounts" className="hover:text-[#183D32]">Instagram & Facebook</Link></li>
                <li><Link href="/dashboard/accounts" className="hover:text-[#183D32]">YouTube Shorts</Link></li>
                <li><Link href="/dashboard/accounts" className="hover:text-[#183D32]">TikTok Posting</Link></li>
                <li><Link href="/dashboard/accounts" className="hover:text-[#183D32]">LinkedIn & X</Link></li>
                <li><Link href="/dashboard/accounts" className="hover:text-[#183D32]">Pinterest</Link></li>
              </ul>
            </div>

            {/* Col 4: Resources & Legal */}
            <div className="space-y-2.5">
              <div className="font-bold text-[#183D32] text-xs">Resources & Legal</div>
              <ul className="space-y-1.5 text-[#183D32]/70">
                <li><Link href="#pricing" className="hover:text-[#183D32]">Pricing Plans</Link></li>
                <li><Link href="#faq" className="hover:text-[#183D32]">FAQ</Link></li>
                <li><Link href="/privacy" className="hover:text-[#183D32]">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-[#183D32]">Terms of Service</Link></li>
                <li><Link href="/contact" className="hover:text-[#183D32]">Contact Support</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[#183D32]/50 text-[11px] gap-4">
            <div>
              © 2026 TrendPost AI. All rights reserved. Built with official platform APIs.
            </div>
            <div>
              Designed with Buffer-inspired editorial minimalism.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

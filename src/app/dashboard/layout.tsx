'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Home,
  PenSquare,
  Calendar,
  Users,
  BarChart2,
  Settings,
  Plus,
  Menu,
  X,
  ChevronDown,
  Bell,
  LogOut,
  Sparkles,
  ListOrdered,
  Image as ImageIcon,
  Palette,
  CreditCard,
  Briefcase,
  TrendingUp,
  Wand2,
  Check,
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
} from '@/components/icons/PlatformIcons';

// Helper to render authentic platform icon
function PlatformMiniIcon({ platform }: { platform: string }) {
  switch (platform.toLowerCase()) {
    case 'instagram':
      return <InstagramIcon className="w-3.5 h-3.5 text-[#E1306C]" />;
    case 'twitter':
    case 'x':
      return <TwitterIcon className="w-3.5 h-3.5 text-slate-800" />;
    case 'linkedin':
      return <LinkedInIcon className="w-3.5 h-3.5 text-[#0A66C2]" />;
    case 'youtube':
      return <YouTubeIcon className="w-3.5 h-3.5 text-[#FF0000]" />;
    case 'tiktok':
      return <TikTokIcon className="w-3.5 h-3.5 text-black" />;
    case 'facebook':
      return <FacebookIcon className="w-3.5 h-3.5 text-[#1877F2]" />;
    case 'pinterest':
      return <PinterestIcon className="w-3.5 h-3.5 text-[#E60023]" />;
    case 'threads':
      return <ThreadsIcon className="w-3.5 h-3.5 text-slate-800" />;
    case 'bluesky':
      return <BlueskyIcon className="w-3.5 h-3.5 text-[#1185FE]" />;
    default:
      return <span className="text-xs">🌐</span>;
  }
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { workspace, setWorkspace, socialAccounts, publishingJobs, userProfile, addToast } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [moreToolsOpen, setMoreToolsOpen] = useState(false);

  const pendingJobsCount = publishingJobs.filter(
    (j) => j.status === 'queued' || j.status === 'uploading' || j.status === 'processing'
  ).length;

  const failedJobsCount = publishingJobs.filter((j) => j.status === 'failed').length;

  // Buffer-Style Primary Sidebar Navigation
  const primaryNavItems = [
    { label: 'Home', href: '/dashboard', icon: Home, exact: true },
    { label: 'Create', href: '/dashboard/composer', icon: PenSquare },
    {
      label: 'Publish',
      href: '/dashboard/calendar',
      icon: Calendar,
      badge: failedJobsCount > 0 ? `${failedJobsCount}` : pendingJobsCount > 0 ? `${pendingJobsCount}` : undefined,
      badgeColor: failedJobsCount > 0 ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700',
    },
    { label: 'Community', href: '/dashboard/accounts', icon: Users },
    { label: 'Insights', href: '/dashboard/analytics', icon: BarChart2 },
    { label: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  // Secondary Tools (Preserving all existing features & routes without clutter)
  const secondaryNavItems = [
    { label: 'Publishing Queue', href: '/dashboard/queue', icon: ListOrdered },
    { label: 'AI Trend Discovery', href: '/dashboard/trends', icon: TrendingUp },
    { label: 'AI Content Studio', href: '/dashboard/studio', icon: Wand2 },
    { label: 'Media Library', href: '/dashboard/media', icon: ImageIcon },
    { label: 'Brand Kit', href: '/dashboard/brand-kit', icon: Palette },
    { label: 'Team Workspace', href: '/dashboard/teams', icon: Briefcase },
    { label: 'Billing & Plan', href: '/dashboard/billing', icon: CreditCard },
  ];

  const sampleWorkspaces = [
    { id: 'ws-demo-01', name: 'Apex Growth Labs', niche: 'Technology & AI' },
    { id: 'ws-demo-02', name: 'Horizon Media Ventures', niche: 'Business & SaaS' },
    { id: 'ws-demo-03', name: 'Solopreneur Studio', niche: 'Fitness & Health' },
  ];

  const handleLogout = () => {
    addToast('info', 'Logged Out', 'You have been signed out of your workspace.');
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col md:flex-row text-slate-800 antialiased font-sans">
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 sticky top-0 z-40">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-[#2E7D5B] flex items-center justify-center text-white">
            <span className="font-bold text-xs tracking-tight">TP</span>
          </div>
          <span className="font-bold text-slate-900 text-base">TrendPost AI</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/dashboard/composer"
            className="p-1.5 rounded-lg bg-[#2E7D5B] text-white"
            title="Create Post"
          >
            <Plus className="h-4 w-4" />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Buffer-Style Left Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-40 h-screen w-64 bg-white border-r border-slate-200 flex flex-col justify-between shrink-0 select-none ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Top Header: Brand Logo & Workspace Selector */}
          <div className="p-4 border-b border-slate-100">
            <Link href="/" className="flex items-center gap-2.5 mb-3 px-1">
              <div className="h-7 w-7 rounded-lg bg-[#2E7D5B] flex items-center justify-center text-white shrink-0">
                <span className="font-bold text-xs tracking-tight">TP</span>
              </div>
              <span className="text-base font-bold tracking-tight text-slate-900">
                TrendPost AI
              </span>
            </Link>

            {/* Workspace Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setWorkspaceMenuOpen(!workspaceMenuOpen)}
                className="w-full flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200/80 hover:bg-slate-100/80 text-left transition"
              >
                <div className="flex items-center gap-2 overflow-hidden">
                  <div className="w-5 h-5 rounded-md bg-[#2E7D5B] text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                    {workspace.name.charAt(0)}
                  </div>
                  <span className="text-xs font-semibold text-slate-800 truncate">
                    {workspace.name}
                  </span>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              </button>

              {/* Workspace Dropdown */}
              {workspaceMenuOpen && (
                <div className="absolute top-full left-0 mt-1 w-full rounded-xl bg-white border border-slate-200 shadow-lg p-1.5 z-50">
                  <div className="text-[10px] uppercase font-bold text-slate-400 px-2 py-1">
                    Workspaces
                  </div>
                  {sampleWorkspaces.map((ws) => (
                    <button
                      key={ws.id}
                      type="button"
                      onClick={() => {
                        setWorkspace({
                          ...workspace,
                          id: ws.id,
                          name: ws.name,
                          niche: ws.niche,
                        });
                        setWorkspaceMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between p-1.5 rounded-lg text-xs text-left hover:bg-slate-50 transition"
                    >
                      <span className="truncate text-slate-700">{ws.name}</span>
                      {workspace.name === ws.name && (
                        <Check className="h-3 w-3 text-[#2E7D5B] shrink-0" />
                      )}
                    </button>
                  ))}
                  <div className="border-t border-slate-100 mt-1 pt-1">
                    <Link
                      href="/onboarding"
                      onClick={() => setWorkspaceMenuOpen(false)}
                      className="flex items-center gap-1.5 p-1.5 rounded-lg text-xs font-medium text-[#2E7D5B] hover:bg-[#E8F5E9]/50 transition"
                    >
                      <Plus className="h-3 w-3" /> New Workspace
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Create Post Button (Buffer-Style) */}
          <div className="px-3 pt-3">
            <Link
              href="/dashboard/composer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2 px-3 rounded-lg bg-[#2E7D5B] hover:bg-[#25684A] text-white font-semibold text-xs shadow-xs transition flex items-center justify-center gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Create Post</span>
            </Link>
          </div>

          {/* Scrollable Middle: Navigation & Channels */}
          <div className="flex-1 px-3 py-3 overflow-y-auto space-y-4">
            {/* 1. Primary Navigation Items */}
            <nav className="space-y-0.5">
              {primaryNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = item.exact
                  ? pathname === item.href
                  : pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition ${
                      isActive
                        ? 'bg-[#E8F5E9] text-[#1B5E20] font-semibold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-[#2E7D5B]' : 'text-slate-500'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.2 rounded-full ${item.badgeColor}`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* 2. Connected Social Channels List (Buffer Signature Feature) */}
            <div className="pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between px-2.5 mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Channels ({socialAccounts.filter((a) => a.status === 'connected').length})
                </span>
                <Link
                  href="/dashboard/accounts"
                  className="text-[10px] font-semibold text-[#2E7D5B] hover:underline"
                  title="Connect more channels"
                >
                  + Add
                </Link>
              </div>

              <div className="space-y-0.5">
                {socialAccounts.map((account) => (
                  <Link
                    key={account.id}
                    href="/dashboard/accounts"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-2.5 py-1 rounded-lg text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 transition group"
                  >
                    <div className="flex items-center gap-2 truncate">
                      <div className="w-5 h-5 rounded-md bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                        <PlatformMiniIcon platform={account.platform} />
                      </div>
                      <span className="truncate text-xs font-medium">
                        {account.account_handle || account.account_name}
                      </span>
                    </div>
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        account.status === 'connected' ? 'bg-emerald-500' : 'bg-amber-400'
                      }`}
                      title={account.status === 'connected' ? 'Active' : 'Reconnect'}
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* 3. Secondary Tools Collapsible Section */}
            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setMoreToolsOpen(!moreToolsOpen)}
                className="w-full flex items-center justify-between px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-slate-600 transition"
              >
                <span>More Tools</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform ${moreToolsOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {moreToolsOpen && (
                <div className="space-y-0.5 mt-1">
                  {secondaryNavItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition ${
                          isActive
                            ? 'bg-[#E8F5E9] text-[#1B5E20] font-semibold'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 text-slate-400" />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Bottom User Profile Section */}
          <div className="p-3 border-t border-slate-200 relative bg-white">
            {/* Plan Badge */}
            <div className="flex items-center justify-between px-2 mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Plan
              </span>
              <span className="text-[10px] font-bold text-[#1B5E20] bg-[#E8F5E9] px-2 py-0.5 rounded-md">
                Pro Plan
              </span>
            </div>

            <button
              type="button"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="w-full flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 transition"
            >
              <div className="flex items-center gap-2 overflow-hidden">
                <img
                  src={
                    userProfile.avatar_url ||
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
                  }
                  alt={userProfile.full_name || 'User'}
                  className="w-7 h-7 rounded-full object-cover border border-slate-200 shrink-0"
                />
                <div className="truncate text-left">
                  <div className="text-xs font-semibold text-slate-800 truncate">
                    {userProfile.full_name || 'Alex Rivers'}
                  </div>
                  <div className="text-[10px] text-slate-500 truncate">
                    {userProfile.email}
                  </div>
                </div>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            </button>

            {/* Profile Dropdown Menu */}
            {userMenuOpen && (
              <div className="absolute bottom-full left-3 right-3 mb-2 rounded-xl bg-white border border-slate-200 shadow-xl p-1.5 z-50">
                <Link
                  href="/dashboard/settings"
                  onClick={() => setUserMenuOpen(false)}
                  className="flex items-center gap-2 p-2 rounded-lg text-xs text-slate-700 hover:bg-slate-50 transition"
                >
                  <Settings className="h-3.5 w-3.5 text-slate-400" /> Account Settings
                </Link>
                <Link
                  href="/dashboard/billing"
                  onClick={() => setUserMenuOpen(false)}
                  className="flex items-center gap-2 p-2 rounded-lg text-xs text-slate-700 hover:bg-slate-50 transition"
                >
                  <CreditCard className="h-3.5 w-3.5 text-slate-400" /> Plan & Usage
                </Link>
                <div className="border-t border-slate-100 my-1" />
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 p-2 rounded-lg text-xs text-rose-600 hover:bg-rose-50 transition"
                >
                  <LogOut className="h-3.5 w-3.5" /> Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Clean Buffer-Style Top Header Bar */}
        <header className="hidden md:flex h-14 border-b border-slate-200 bg-white px-8 items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-800">{workspace.name}</span>
            <span className="text-slate-300">/</span>
            <span className="text-xs text-slate-500 capitalize">
              {pathname === '/dashboard' ? 'Overview' : pathname.split('/')[2]?.replace(/-/g, ' ')}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/queue"
              className="relative p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-50 border border-slate-200 transition"
              title="Publishing Queue"
            >
              <Bell className="h-4 w-4" />
              {failedJobsCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" />
              )}
            </Link>

            <Link
              href="/dashboard/composer"
              className="px-3.5 py-1.5 rounded-lg bg-[#2E7D5B] hover:bg-[#25684A] text-white font-medium text-xs shadow-xs transition flex items-center gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Create Post</span>
            </Link>
          </div>
        </header>

        {/* Page Content Viewport */}
        <main className="flex-1 p-5 sm:p-7 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

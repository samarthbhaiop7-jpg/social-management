'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Sparkles,
  LayoutDashboard,
  Users,
  PenSquare,
  TrendingUp,
  Wand2,
  Calendar,
  ListOrdered,
  BarChart3,
  Image as ImageIcon,
  Palette,
  Briefcase,
  CreditCard,
  Settings,
  Plus,
  Menu,
  X,
  ChevronDown,
  Bell,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { workspace, setWorkspace, publishingJobs, userProfile, addToast } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const pendingJobsCount = publishingJobs.filter(
    (j) => j.status === 'queued' || j.status === 'uploading' || j.status === 'processing'
  ).length;

  const failedJobsCount = publishingJobs.filter((j) => j.status === 'failed').length;

  const navItems = [
    { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Connected Accounts', href: '/dashboard/accounts', icon: Users },
    { label: 'Create Post', href: '/dashboard/composer', icon: PenSquare, highlight: true },
    { label: 'AI Trend Discovery', href: '/dashboard/trends', icon: TrendingUp },
    { label: 'AI Content Studio', href: '/dashboard/studio', icon: Wand2 },
    { label: 'Publishing Calendar', href: '/dashboard/calendar', icon: Calendar },
    {
      label: 'Publishing Queue',
      href: '/dashboard/queue',
      icon: ListOrdered,
      badge: failedJobsCount > 0 ? `${failedJobsCount} failed` : pendingJobsCount > 0 ? `${pendingJobsCount}` : undefined,
      badgeColor: failedJobsCount > 0 ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : 'bg-violet-500/20 text-violet-300 border-violet-500/30',
    },
    { label: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
    { label: 'Media Library', href: '/dashboard/media', icon: ImageIcon },
    { label: 'Brand Kit', href: '/dashboard/brand-kit', icon: Palette },
    { label: 'Team Workspace', href: '/dashboard/teams', icon: Briefcase },
    { label: 'Billing and Usage', href: '/dashboard/billing', icon: CreditCard },
    { label: 'Settings', href: '/dashboard/settings', icon: Settings },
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
    <div className="min-h-screen bg-[#090D16] flex flex-col md:flex-row text-slate-100">
      {/* Mobile Header Bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-[#0B0F17] border-b border-slate-800 sticky top-0 z-40">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-violet-600 flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold text-white text-base">TrendPost.AI</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/dashboard/composer"
            className="p-2 rounded-lg bg-violet-600 text-white"
          >
            <Plus className="h-4 w-4" />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 text-slate-300 border border-slate-800"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Persistent Desktop Sidebar & Mobile Drawer */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-40 h-screen w-64 bg-[#0B0F17] border-r border-slate-800/90 flex flex-col justify-between transition-transform duration-200 shrink-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Logo & Workspace Selector */}
          <div className="p-4 border-b border-slate-800/80">
            <Link href="/" className="flex items-center gap-2.5 mb-4 px-1">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold tracking-tight text-white leading-tight">
                  TrendPost<span className="text-violet-400">.AI</span>
                </span>
                <span className="text-[10px] text-slate-400">Omnichannel SaaS</span>
              </div>
            </Link>

            {/* Workspace Switcher Pill */}
            <div className="relative">
              <button
                onClick={() => setWorkspaceMenuOpen(!workspaceMenuOpen)}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 text-left transition"
              >
                <div className="flex items-center gap-2 overflow-hidden">
                  <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-600 to-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {workspace.name.charAt(0)}
                  </div>
                  <div className="truncate">
                    <div className="text-xs font-semibold text-white truncate">{workspace.name}</div>
                    <div className="text-[10px] text-slate-400 truncate">{workspace.niche}</div>
                  </div>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              </button>

              {/* Workspace Dropdown */}
              {workspaceMenuOpen && (
                <div className="absolute top-full left-0 mt-1 w-full rounded-xl bg-[#0F1629] border border-slate-700 shadow-2xl p-1.5 z-50">
                  <div className="text-[10px] uppercase font-bold text-slate-400 px-2 py-1">
                    Your Workspaces
                  </div>
                  {sampleWorkspaces.map((ws) => (
                    <button
                      key={ws.id}
                      onClick={() => {
                        setWorkspace({
                          ...workspace,
                          id: ws.id,
                          name: ws.name,
                          niche: ws.niche,
                        });
                        setWorkspaceMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between p-2 rounded-lg text-xs text-left hover:bg-slate-800 transition"
                    >
                      <span className="truncate">{ws.name}</span>
                      {workspace.name === ws.name && (
                        <Check className="h-3 w-3 text-violet-400 shrink-0" />
                      )}
                    </button>
                  ))}
                  <div className="border-t border-slate-800 mt-1 pt-1">
                    <Link
                      href="/onboarding"
                      onClick={() => setWorkspaceMenuOpen(false)}
                      className="flex items-center gap-1.5 p-2 rounded-lg text-[11px] text-violet-400 hover:bg-slate-800/80 transition"
                    >
                      <Plus className="h-3 w-3" /> New Workspace
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Create Post Button */}
          <div className="px-3 pt-3">
            <Link
              href="/dashboard/composer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-violet-600/30 transition flex items-center justify-center gap-2"
            >
              <Plus className="h-3.5 w-3.5" />
              Create Post
            </Link>
          </div>

          {/* 13 Navigation Menu Items */}
          <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition ${
                    isActive
                      ? 'bg-violet-600/20 text-violet-300 border border-violet-500/40 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-violet-400' : 'text-slate-400'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Bottom User Profile Section */}
          <div className="p-3 border-t border-slate-800/80 relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-900/80 transition"
            >
              <div className="flex items-center gap-2.5 overflow-hidden">
                <img
                  src={
                    userProfile.avatar_url ||
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
                  }
                  alt={userProfile.full_name || 'User'}
                  className="w-8 h-8 rounded-full object-cover border border-slate-700 shrink-0"
                />
                <div className="truncate text-left">
                  <div className="text-xs font-semibold text-white truncate">
                    {userProfile.full_name || 'Alex Rivers'}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">
                    {userProfile.email}
                  </div>
                </div>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            </button>

            {userMenuOpen && (
              <div className="absolute bottom-full left-3 right-3 mb-2 rounded-xl bg-[#0F1629] border border-slate-700 shadow-2xl p-1.5 z-50">
                <Link
                  href="/dashboard/settings"
                  onClick={() => setUserMenuOpen(false)}
                  className="flex items-center gap-2 p-2 rounded-lg text-xs text-slate-300 hover:bg-slate-800 transition"
                >
                  <Settings className="h-3.5 w-3.5 text-slate-400" /> Account Settings
                </Link>
                <Link
                  href="/dashboard/billing"
                  onClick={() => setUserMenuOpen(false)}
                  className="flex items-center gap-2 p-2 rounded-lg text-xs text-slate-300 hover:bg-slate-800 transition"
                >
                  <CreditCard className="h-3.5 w-3.5 text-slate-400" /> Plan & Usage (Pro)
                </Link>
                <div className="border-t border-slate-800 my-1" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 p-2 rounded-lg text-xs text-rose-400 hover:bg-rose-950/40 transition"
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
        {/* Top Header */}
        <header className="hidden md:flex h-16 border-b border-slate-800/80 bg-[#0B0F17]/60 backdrop-blur-md px-8 items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <div className="text-xs text-slate-400 flex items-center gap-2">
              <span className="font-semibold text-slate-200">{workspace.name}</span>
              <span>/</span>
              <span className="text-violet-400 font-medium capitalize">
                {pathname.split('/')[2] || 'Overview'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/queue"
              className="relative p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition"
              title="Publishing Queue"
            >
              <Bell className="h-4 w-4" />
              {failedJobsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              )}
            </Link>

            <Link
              href="/dashboard/composer"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-md shadow-violet-600/20 transition flex items-center gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" /> Create Post
            </Link>
          </div>
        </header>

        {/* Page Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

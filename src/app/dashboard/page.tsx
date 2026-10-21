'use client';

import React from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  Share2,
  Calendar,
  Sparkles,
  ArrowRight,
  Plus,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Users,
  Eye,
  Heart,
  BarChart2,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatNumber, formatDate } from '@/lib/utils';

export default function DashboardOverviewPage() {
  const { workspace, socialAccounts, posts, publishingJobs, trendTopics, retryJob, addToast } = useApp();

  const connectedAccountsCount = socialAccounts.filter((a) => a.status === 'connected').length;
  const scheduledPostsCount = posts.filter((p) => p.status === 'scheduled').length;
  const publishedJobsCount = publishingJobs.filter((j) => j.status === 'published').length;
  const failedJobsCount = publishingJobs.filter((j) => j.status === 'failed').length;

  const topTrends = trendTopics.slice(0, 3);
  const recentJobs = publishingJobs.slice(0, 5);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Top Welcome Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-violet-950/60 via-slate-900 to-indigo-950/40 border border-violet-500/20 p-6 sm:p-8 overflow-hidden shadow-xl">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-3">
              <Sparkles className="h-3.5 w-3.5 text-violet-400" />
              <span>Workspace: {workspace.name}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome back to your Publishing Command Center
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Targeting <span className="text-violet-300 font-semibold">{workspace.niche}</span> audiences in {workspace.target_country}. You have {connectedAccountsCount} channels synchronized.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/dashboard/trends"
              className="px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 text-xs font-semibold transition flex items-center gap-2"
            >
              <TrendingUp className="h-4 w-4 text-violet-400" />
              Trends
            </Link>
            <Link
              href="/dashboard/composer"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30 transition flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Create Post
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Connected Channels */}
        <div className="p-5 rounded-2xl bg-[#0F1629] border border-slate-800">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Connected Channels</span>
            <Users className="h-4 w-4 text-violet-400" />
          </div>
          <div className="mt-2 text-2xl font-bold text-white flex items-baseline gap-2">
            {connectedAccountsCount}
            <span className="text-xs font-medium text-slate-400">/ {socialAccounts.length} active</span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Multi-account sync enabled</span>
          </div>
        </div>

        {/* Scheduled Posts */}
        <div className="p-5 rounded-2xl bg-[#0F1629] border border-slate-800">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Scheduled in Queue</span>
            <Calendar className="h-4 w-4 text-blue-400" />
          </div>
          <div className="mt-2 text-2xl font-bold text-white flex items-baseline gap-2">
            {scheduledPostsCount}
            <span className="text-xs font-medium text-slate-400">posts ready</span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-xs text-blue-400">
            <Clock className="h-3.5 w-3.5" />
            <span>Persistent cron runner active</span>
          </div>
        </div>

        {/* Omnichannel Deliveries */}
        <div className="p-5 rounded-2xl bg-[#0F1629] border border-slate-800">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Total Published Jobs</span>
            <Share2 className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl font-bold text-white flex items-baseline gap-2">
            {publishedJobsCount}
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/30">
              98.2% Success
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-400">
            Across Meta, X, LinkedIn, YT & TikTok
          </div>
        </div>

        {/* Failures & Health */}
        <div className="p-5 rounded-2xl bg-[#0F1629] border border-slate-800">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Needs Reconnection</span>
            <AlertTriangle className={`h-4 w-4 ${failedJobsCount > 0 ? 'text-amber-400' : 'text-slate-500'}`} />
          </div>
          <div className="mt-2 text-2xl font-bold text-white flex items-baseline gap-2">
            {failedJobsCount}
            <span className="text-xs font-medium text-slate-400">actionable alerts</span>
          </div>
          <div className="mt-3 text-xs">
            {failedJobsCount > 0 ? (
              <Link href="/dashboard/queue" className="text-amber-400 hover:underline flex items-center gap-1">
                Inspect failed jobs & retry →
              </Link>
            ) : (
              <span className="text-emerald-400">All provider tokens healthy</span>
            )}
          </div>
        </div>
      </div>

      {/* Two Column Layout: Breakout Trends & Recent Publishing Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Breakout Trends Card (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0F1629] border border-slate-800 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-violet-600/20 text-violet-400">
                  <TrendingUp className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Live Trending Topics in {workspace.niche}</h3>
                  <p className="text-xs text-slate-400">Google Trends velocity data synchronized 10 minutes ago</p>
                </div>
              </div>
              <Link
                href="/dashboard/trends"
                className="text-xs font-semibold text-violet-400 hover:text-violet-300 flex items-center gap-1"
              >
                View All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="space-y-3 mt-4">
              {topTrends.map((trend) => (
                <div
                  key={trend.id}
                  className="p-4 rounded-xl bg-[#090D16] border border-slate-800/90 hover:border-violet-500/30 transition group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white group-hover:text-violet-300 transition">
                          {trend.topic_name}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                            trend.trend_direction === 'breakout'
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          }`}
                        >
                          {trend.trend_direction} (+{trend.growth_percentage}%)
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                        Angle: {trend.content_angles[0]}
                      </p>
                    </div>

                    <Link
                      href={`/dashboard/studio?topic=${encodeURIComponent(trend.topic_name)}`}
                      className="px-3 py-1.5 rounded-lg bg-violet-600/20 hover:bg-violet-600 border border-violet-500/30 hover:border-transparent text-violet-300 hover:text-white text-xs font-semibold transition shrink-0 flex items-center gap-1.5"
                    >
                      <Sparkles className="h-3 w-3" />
                      Create
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Source: Google Trends & Velocity Engine</span>
            <Link href="/dashboard/studio" className="text-violet-400 hover:underline">
              Open AI Content Studio →
            </Link>
          </div>
        </div>

        {/* Recent Publishing Queue Feed (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0F1629] border border-slate-800 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-blue-600/20 text-blue-400">
                  <Share2 className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Recent Publishing Activity</h3>
                  <p className="text-xs text-slate-400">Independent per-account publishing tracking</p>
                </div>
              </div>
              <Link
                href="/dashboard/queue"
                className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1"
              >
                Queue <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="space-y-3 mt-4">
              {recentJobs.map((job) => (
                <div
                  key={job.id}
                  className="p-3 rounded-xl bg-[#090D16] border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <span className="capitalize font-semibold text-slate-300 shrink-0">
                      {job.platform}:
                    </span>
                    <span className="text-slate-400 truncate max-w-[150px]">
                      {job.post?.title || 'Cross-platform update'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {job.status === 'published' && (
                      <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                        Published ✓
                      </span>
                    )}
                    {job.status === 'scheduled' && (
                      <span className="text-[10px] font-semibold text-blue-400 bg-blue-950/60 px-2 py-0.5 rounded border border-blue-800/40">
                        Scheduled
                      </span>
                    )}
                    {job.status === 'failed' && (
                      <button
                        onClick={() => retryJob(job.id)}
                        className="text-[10px] font-semibold text-rose-300 hover:text-rose-100 bg-rose-950/80 px-2 py-0.5 rounded border border-rose-800/60 flex items-center gap-1 transition"
                      >
                        <RefreshCw className="h-2.5 w-2.5" /> Retry
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Idempotency-safe jobs</span>
            <Link href="/dashboard/queue" className="text-blue-400 hover:underline">
              Inspect all job logs →
            </Link>
          </div>
        </div>
      </div>

      {/* Connected Channels Overview Bar */}
      <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white">Connected Accounts Health</h3>
            <p className="text-xs text-slate-400">Official OAuth connections for {workspace.name}</p>
          </div>
          <Link
            href="/dashboard/accounts"
            className="text-xs font-semibold text-violet-400 hover:text-violet-300"
          >
            Manage Accounts ({socialAccounts.length}) →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {socialAccounts.map((acc) => (
            <div
              key={acc.id}
              className={`p-3.5 rounded-xl border text-center transition flex flex-col items-center justify-between ${
                acc.status === 'connected'
                  ? 'bg-[#090D16] border-slate-800'
                  : 'bg-rose-950/20 border-rose-800/40'
              }`}
            >
              <img
                src={
                  acc.profile_picture_url ||
                  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80'
                }
                alt={acc.account_name}
                className="w-10 h-10 rounded-full object-cover border border-slate-700 mb-2"
              />
              <div className="text-xs font-semibold text-white truncate max-w-full">
                {acc.account_name}
              </div>
              <div className="text-[10px] text-slate-400 truncate max-w-full mb-2">
                {acc.account_handle || acc.platform}
              </div>
              <span
                className={`text-[9px] font-semibold px-2 py-0.5 rounded-full uppercase ${
                  acc.status === 'connected'
                    ? 'text-emerald-400 bg-emerald-950/60'
                    : 'text-rose-300 bg-rose-950/80'
                }`}
              >
                {acc.status === 'connected' ? 'Active' : 'Reconnect'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

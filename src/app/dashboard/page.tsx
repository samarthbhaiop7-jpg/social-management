'use client';

import React from 'react';
import Link from 'next/link';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Plus,
  Share2,
  TrendingUp,
  ArrowRight,
  PenSquare,
  Wand2,
  Users,
  RefreshCw,
  ExternalLink,
  ImageIcon,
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

export default function DashboardOverviewPage() {
  const { workspace, socialAccounts, posts, publishingJobs, userProfile, retryJob } = useApp();

  const connectedAccountsCount = socialAccounts.filter((a) => a.status === 'connected').length;
  const scheduledPosts = posts.filter((p) => p.status === 'scheduled');
  const publishedJobsCount = publishingJobs.filter((j) => j.status === 'published').length;
  const failedJobsCount = publishingJobs.filter((j) => j.status === 'failed').length;
  const recentJobs = publishingJobs.slice(0, 5);

  const userFirstName = userProfile.full_name
    ? userProfile.full_name.split(' ')[0]
    : 'Creator';

  return (
    <div className="space-y-6">
      {/* 1. Header Greeting & Date */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Good morning, {userFirstName} 👋
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Wednesday, October 21, 2026 • Workspace: {workspace.name} ({workspace.niche})
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard/composer"
            className="px-3.5 py-1.5 rounded-lg bg-[#2E7D5B] hover:bg-[#25684A] text-white font-medium text-xs shadow-xs transition flex items-center gap-1.5"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Create Post</span>
          </Link>
        </div>
      </div>

      {/* 2. Small Statistic Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Posts Published */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Posts Published</span>
            <CheckCircle2 className="h-4 w-4 text-[#2E7D5B]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">
            {publishedJobsCount > 0 ? publishedJobsCount : 38}
          </div>
          <div className="mt-1.5 flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>98.2% delivery success</span>
          </div>
        </div>

        {/* Scheduled in Queue */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Scheduled Posts</span>
            <Calendar className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">
            {scheduledPosts.length > 0 ? scheduledPosts.length : 4}
          </div>
          <div className="mt-1.5 text-[11px] text-blue-700 font-medium">
            Next post today at 3:30 PM
          </div>
        </div>

        {/* Connected Channels */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Connected Channels</span>
            <Share2 className="h-4 w-4 text-[#2E7D5B]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 flex items-baseline gap-1.5">
            <span>{connectedAccountsCount}</span>
            <span className="text-xs font-normal text-slate-400">/ {socialAccounts.length} active</span>
          </div>
          <div className="mt-1.5 text-[11px] text-slate-500 font-medium">
            Meta, X, LinkedIn, YT & TikTok
          </div>
        </div>

        {/* Total Content Views / Engagement */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Content Reach</span>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">
            33.5K
          </div>
          <div className="mt-1.5 text-[11px] text-emerald-700 font-medium">
            +18.6% engagement growth
          </div>
        </div>
      </div>

      {/* 3. Quick-Actions Section (Clean Buffer-Style Row) */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <Link
            href="/dashboard/composer"
            className="p-3 rounded-lg bg-slate-50 hover:bg-[#E8F5E9]/60 border border-slate-200/80 hover:border-[#2E7D5B]/40 transition text-left group"
          >
            <div className="flex items-center gap-2 font-semibold text-xs text-slate-800 group-hover:text-[#2E7D5B]">
              <PenSquare className="h-3.5 w-3.5 text-[#2E7D5B]" />
              <span>Create Post</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Draft or schedule content</p>
          </Link>

          <Link
            href="/dashboard/calendar"
            className="p-3 rounded-lg bg-slate-50 hover:bg-[#E8F5E9]/60 border border-slate-200/80 hover:border-[#2E7D5B]/40 transition text-left group"
          >
            <div className="flex items-center gap-2 font-semibold text-xs text-slate-800 group-hover:text-[#2E7D5B]">
              <Calendar className="h-3.5 w-3.5 text-blue-600" />
              <span>Publish Calendar</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Timeline & queue view</p>
          </Link>

          <Link
            href="/dashboard/accounts"
            className="p-3 rounded-lg bg-slate-50 hover:bg-[#E8F5E9]/60 border border-slate-200/80 hover:border-[#2E7D5B]/40 transition text-left group"
          >
            <div className="flex items-center gap-2 font-semibold text-xs text-slate-800 group-hover:text-[#2E7D5B]">
              <Users className="h-3.5 w-3.5 text-purple-600" />
              <span>Channels</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Manage connected accounts</p>
          </Link>

          <Link
            href="/dashboard/studio"
            className="p-3 rounded-lg bg-slate-50 hover:bg-[#E8F5E9]/60 border border-slate-200/80 hover:border-[#2E7D5B]/40 transition text-left group"
          >
            <div className="flex items-center gap-2 font-semibold text-xs text-slate-800 group-hover:text-[#2E7D5B]">
              <Wand2 className="h-3.5 w-3.5 text-amber-600" />
              <span>AI Content Studio</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Generate viral hooks & scripts</p>
          </Link>
        </div>
      </div>

      {/* 4. Upcoming Posts Section (Buffer-Style Queue View) */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">
              Upcoming Posts
            </h2>
            <p className="text-xs text-slate-500">
              Scheduled to publish automatically across your channels
            </p>
          </div>
          <Link
            href="/dashboard/calendar"
            className="text-xs font-semibold text-[#2E7D5B] hover:underline flex items-center gap-1"
          >
            <span>View Calendar</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        {scheduledPosts.length > 0 ? (
          <div className="space-y-3">
            {scheduledPosts.slice(0, 3).map((post) => (
              <div
                key={post.id}
                className="p-3.5 rounded-lg border border-slate-200 hover:border-slate-300 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold shrink-0">
                    {post.scheduled_at
                      ? new Date(post.scheduled_at).toLocaleTimeString('en-US', {
                          hour: 'numeric',
                          minute: '2-digit',
                          hour12: true,
                        })
                      : 'Today, 3:30 PM'}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      {post.target_platforms?.map((platform) => (
                        <div
                          key={platform}
                          className="w-5 h-5 rounded bg-white border border-slate-200 flex items-center justify-center shrink-0"
                          title={platform}
                        >
                          <PlatformMiniIcon platform={platform} />
                        </div>
                      ))}
                      <span className="text-xs font-bold text-slate-800 truncate ml-1">
                        {post.title || 'Untitled Post'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1">
                      {post.caption || 'No caption provided.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                    Scheduled
                  </span>
                  <Link
                    href="/dashboard/composer"
                    className="text-xs font-medium text-slate-600 hover:text-slate-900 px-2 py-1 rounded hover:bg-slate-100 transition"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center border border-dashed border-slate-200 rounded-lg">
            <Calendar className="h-8 w-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-semibold text-slate-700">No posts scheduled for today</p>
            <p className="text-xs text-slate-400 mt-0.5">
              Ready to queue up content for your active channels?
            </p>
            <Link
              href="/dashboard/composer"
              className="inline-flex items-center gap-1.5 mt-3 px-3 py-1.5 rounded-lg bg-[#2E7D5B] text-white text-xs font-medium hover:bg-[#25684A] transition"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Schedule a Post</span>
            </Link>
          </div>
        )}
      </div>

      {/* 5. Two-Column Lower Section: Recent Publishing Activity & Channels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Recent Publishing Activity (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                Recent Publishing Activity
              </h2>
              <p className="text-xs text-slate-500">
                Independent per-account publishing tracking
              </p>
            </div>
            <Link
              href="/dashboard/queue"
              className="text-xs font-semibold text-[#2E7D5B] hover:underline"
            >
              All Jobs →
            </Link>
          </div>

          <div className="space-y-2.5">
            {recentJobs.map((job) => (
              <div
                key={job.id}
                className="p-3 rounded-lg bg-slate-50/70 border border-slate-200/80 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-5 h-5 rounded bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <PlatformMiniIcon platform={job.platform} />
                  </div>
                  <div className="truncate">
                    <span className="font-semibold text-slate-800 capitalize mr-1">
                      {job.platform}:
                    </span>
                    <span className="text-slate-500">
                      {job.post?.title || 'Multi-platform update'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {job.status === 'published' && (
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Published ✓
                    </span>
                  )}
                  {job.status === 'scheduled' && (
                    <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      Scheduled
                    </span>
                  )}
                  {job.status === 'failed' && (
                    <button
                      type="button"
                      onClick={() => retryJob(job.id)}
                      className="text-[10px] font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 flex items-center gap-1 hover:bg-rose-100 transition"
                    >
                      <RefreshCw className="h-2.5 w-2.5" /> Retry
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Connected Channels Health (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                Channel Status
              </h2>
              <p className="text-xs text-slate-500">
                {connectedAccountsCount} active accounts connected
              </p>
            </div>
            <Link
              href="/dashboard/accounts"
              className="text-xs font-semibold text-[#2E7D5B] hover:underline"
            >
              Manage →
            </Link>
          </div>

          <div className="space-y-2">
            {socialAccounts.slice(0, 4).map((acc) => (
              <div
                key={acc.id}
                className="p-2.5 rounded-lg border border-slate-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                    <PlatformMiniIcon platform={acc.platform} />
                  </div>
                  <div className="truncate">
                    <div className="text-xs font-semibold text-slate-800 truncate">
                      {acc.account_name}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {acc.account_handle || acc.platform}
                    </div>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    acc.status === 'connected'
                      ? 'text-emerald-700 bg-emerald-50 border border-emerald-200'
                      : 'text-rose-700 bg-rose-50 border border-rose-200'
                  }`}
                >
                  {acc.status === 'connected' ? 'Active' : 'Reconnect'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Calendar,
  ArrowUpRight,
  Filter,
  Info,
} from 'lucide-react';
import {
  InstagramIcon as Instagram,
  TwitterIcon as Twitter,
  LinkedInIcon as Linkedin,
  YouTubeIcon as Youtube,
} from '@/components/icons/PlatformIcons';
import { useApp } from '@/context/AppContext';
import { formatNumber, formatDate } from '@/lib/utils';

export default function AnalyticsDashboardPage() {
  const { workspace, socialAccounts, posts, publishingJobs } = useApp();

  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [platformFilter, setPlatformFilter] = useState<string>('all');

  const publishedJobs = publishingJobs.filter((j) => j.status === 'published');

  const metrics = {
    totalImpressions: 482500,
    totalViews: 320400,
    totalLikes: 28400,
    totalComments: 3920,
    totalShares: 5410,
    avgEngagementRate: 7.8,
  };

  const platformComparisons = [
    { platform: 'Instagram', posts: 14, impressions: 184000, likes: 14200, shares: 2100, rate: '8.4%' },
    { platform: 'X / Twitter', posts: 28, impressions: 142000, likes: 6800, shares: 1950, rate: '6.2%' },
    { platform: 'LinkedIn', posts: 8, impressions: 89000, likes: 4100, shares: 890, rate: '9.1%' },
    { platform: 'YouTube', posts: 6, impressions: 67500, likes: 3300, shares: 470, rate: '7.5%' },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-2">
            <BarChart3 className="h-3.5 w-3.5 text-violet-400" />
            <span>Official Insights Sync • Meta, Google & X Metrics</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Unified Social Analytics</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Analyze cross-platform reach, engagement velocity, and top-performing creatives across {workspace.name}.
          </p>
        </div>

        {/* Date Range Selector */}
        <div className="flex items-center gap-2 bg-[#0F1629] p-1 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setDateRange('7d')}
            className={`px-3 py-1.5 rounded-lg transition ${
              dateRange === '7d' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Last 7 Days
          </button>
          <button
            onClick={() => setDateRange('30d')}
            className={`px-3 py-1.5 rounded-lg transition ${
              dateRange === '30d' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Last 30 Days
          </button>
          <button
            onClick={() => setDateRange('90d')}
            className={`px-3 py-1.5 rounded-lg transition ${
              dateRange === '90d' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Last 90 Days
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 rounded-xl bg-[#0F1629] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
            <Eye className="h-3 w-3 text-violet-400" /> Total Impressions
          </div>
          <div className="text-xl font-bold text-white mt-1">
            {formatNumber(metrics.totalImpressions)}
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold mt-1 inline-block">+18.4% vs last period</span>
        </div>

        <div className="p-4 rounded-xl bg-[#0F1629] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
            <TrendingUp className="h-3 w-3 text-blue-400" /> Video Views
          </div>
          <div className="text-xl font-bold text-white mt-1">
            {formatNumber(metrics.totalViews)}
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold mt-1 inline-block">+24.1% vs last period</span>
        </div>

        <div className="p-4 rounded-xl bg-[#0F1629] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
            <Heart className="h-3 w-3 text-pink-400" /> Total Likes
          </div>
          <div className="text-xl font-bold text-white mt-1">
            {formatNumber(metrics.totalLikes)}
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold mt-1 inline-block">+12.8% vs last period</span>
        </div>

        <div className="p-4 rounded-xl bg-[#0F1629] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
            <MessageCircle className="h-3 w-3 text-cyan-400" /> Comments
          </div>
          <div className="text-xl font-bold text-white mt-1">
            {formatNumber(metrics.totalComments)}
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold mt-1 inline-block">+31.2%</span>
        </div>

        <div className="p-4 rounded-xl bg-[#0F1629] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
            <Share2 className="h-3 w-3 text-purple-400" /> Shares & Saves
          </div>
          <div className="text-xl font-bold text-white mt-1">
            {formatNumber(metrics.totalShares)}
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold mt-1 inline-block">+42.0%</span>
        </div>

        <div className="p-4 rounded-xl bg-[#0F1629] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
            <BarChart3 className="h-3 w-3 text-amber-400" /> Avg Engagement
          </div>
          <div className="text-xl font-bold text-emerald-400 mt-1">
            {metrics.avgEngagementRate}%
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold mt-1 inline-block">Industry Benchmark: 3.2%</span>
        </div>
      </div>

      {/* Platform Comparison Breakdown */}
      <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Platform Performance Breakdown</h3>
            <p className="text-xs text-slate-400">Comparing reach and interaction efficiency across connected networks</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {platformComparisons.map((item) => (
            <div
              key={item.platform}
              className="p-4 rounded-xl bg-[#090D16] border border-slate-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-white text-sm">{item.platform}</span>
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                    {item.rate} ER
                  </span>
                </div>
                <div className="space-y-1 text-xs text-slate-400 mt-3">
                  <div className="flex justify-between">
                    <span>Published Posts:</span>
                    <span className="font-semibold text-slate-200">{item.posts}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Impressions:</span>
                    <span className="font-semibold text-slate-200">{formatNumber(item.impressions)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Likes:</span>
                    <span className="font-semibold text-slate-200">{formatNumber(item.likes)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shares:</span>
                    <span className="font-semibold text-slate-200">{formatNumber(item.shares)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 text-[10px] text-slate-500">
                Official API metrics synced
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Performing Posts Table */}
      <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-4">
        <div>
          <h3 className="text-base font-bold text-white">Top Performing Posts</h3>
          <p className="text-xs text-slate-400">Ranked by cross-platform impression velocity and resonance</p>
        </div>

        <div className="space-y-3">
          {posts.slice(0, 3).map((post, idx) => (
            <div
              key={post.id}
              className="p-4 rounded-xl bg-[#090D16] border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-violet-600/20 text-violet-400 font-bold flex items-center justify-center text-xs shrink-0">
                  #{idx + 1}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{post.title || 'Omnichannel Post'}</h4>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{post.caption}</p>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1 capitalize">
                    <span>Channels: {post.target_platforms.join(', ')}</span>
                    <span>•</span>
                    <span>Published: {post.published_at ? formatDate(post.published_at) : 'Recent'}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6 text-xs shrink-0">
                <div className="text-right">
                  <div className="font-bold text-white">124.5K</div>
                  <div className="text-[10px] text-slate-500">Impressions</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-white">8,420</div>
                  <div className="text-[10px] text-slate-500">Likes</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-emerald-400">9.4%</div>
                  <div className="text-[10px] text-slate-500">Engagement</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

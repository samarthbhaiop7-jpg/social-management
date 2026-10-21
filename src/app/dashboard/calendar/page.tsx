'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  Filter,
  MoreVertical,
  CheckCircle2,
  Trash2,
  Copy,
  Edit2,
  Share2,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Post, SocialPlatform } from '@/types';
import { formatDate } from '@/lib/utils';

export default function PublishingCalendarPage() {
  const { posts, deletePost, duplicatePost, userProfile, addToast } = useApp();

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const [currentDate, setCurrentDate] = useState(() => new Date('2026-10-21T08:00:00Z'));
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');
  const [platformFilter, setPlatformFilter] = useState<string>('all');

  // Filter posts
  const scheduledPosts = posts.filter((p) => {
    const isScheduled = p.status === 'scheduled' || Boolean(p.scheduled_at);
    const matchesPlatform =
      platformFilter === 'all' || (p.target_platforms && p.target_platforms.includes(platformFilter as SocialPlatform));
    return isScheduled && matchesPlatform;
  });

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold mb-2">
            <Clock className="h-3.5 w-3.5 text-blue-400" />
            <span>Persistent Background Queue • Timezone: {userProfile.preferred_timezone}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Publishing Calendar</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            View, reschedule, and manage scheduled omnichannel distributions across your timeline.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard/composer"
            className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs transition flex items-center gap-1.5 shadow-md shadow-violet-600/30"
          >
            <Plus className="h-3.5 w-3.5" /> Schedule New Post
          </Link>
        </div>
      </div>

      {/* Controls & Navigation Strip */}
      <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Month Selector */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <button
              onClick={handlePrevMonth}
              className="p-2 rounded-lg bg-[#090D16] border border-slate-800 text-slate-300 hover:text-white transition"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-2 rounded-lg bg-[#090D16] border border-slate-800 text-slate-300 hover:text-white transition"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <h2 className="text-base font-bold text-white">
            {monthNames[month]} {year}
          </h2>
        </div>

        {/* View Mode & Filter */}
        <div className="flex items-center gap-3">
          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500 capitalize"
          >
            <option value="all">All Channels</option>
            <option value="instagram">Instagram</option>
            <option value="twitter">X / Twitter</option>
            <option value="linkedin">LinkedIn</option>
            <option value="youtube">YouTube</option>
            <option value="tiktok">TikTok</option>
          </select>

          <div className="flex items-center bg-[#090D16] p-1 rounded-xl border border-slate-800 text-xs font-semibold">
            <button
              onClick={() => setViewMode('month')}
              className={`px-3 py-1 rounded-lg transition ${
                viewMode === 'month' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1 rounded-lg transition ${
                viewMode === 'week' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setViewMode('day')}
              className={`px-3 py-1 rounded-lg transition ${
                viewMode === 'day' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Day
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid (Month View) */}
      <div className="rounded-2xl bg-[#0F1629] border border-slate-800 overflow-hidden shadow-2xl">
        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-slate-800 bg-[#0B0F17] text-center text-[11px] font-bold text-slate-400 py-3">
          <span>SUN</span>
          <span>MON</span>
          <span>TUE</span>
          <span>WED</span>
          <span>THU</span>
          <span>FRI</span>
          <span>SAT</span>
        </div>

        {/* Days Cells */}
        <div className="grid grid-cols-7 auto-rows-fr divide-x divide-y divide-slate-800/80 bg-[#090D16]/40 min-h-[500px]">
          {/* Leading empty cells */}
          {Array.from({ length: firstDayIndex }).map((_, index) => (
            <div key={`empty-${index}`} className="p-2 bg-[#090D16]/90 min-h-[90px]" />
          ))}

          {/* Actual days in month */}
          {Array.from({ length: daysInMonth }).map((_, index) => {
            const dayNumber = index + 1;
            const isToday =
              mounted &&
              dayNumber === 21 &&
              month === 9 &&
              year === 2026;

            // Match posts scheduled on this date
            const dayPosts = scheduledPosts.filter((p) => {
              if (!p.scheduled_at) return false;
              const d = new Date(p.scheduled_at);
              return d.getDate() === dayNumber && d.getMonth() === month && d.getFullYear() === year;
            });

            return (
              <div
                key={dayNumber}
                className={`p-2 min-h-[90px] transition flex flex-col justify-between hover:bg-slate-900/50 ${
                  isToday ? 'bg-violet-950/20' : ''
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span
                    className={`font-mono text-[11px] font-bold w-6 h-6 flex items-center justify-center rounded-full ${
                      isToday ? 'bg-violet-600 text-white shadow-sm' : 'text-slate-400'
                    }`}
                  >
                    {dayNumber}
                  </span>
                </div>

                <div className="space-y-1.5 overflow-hidden">
                  {dayPosts.map((post) => (
                    <div
                      key={post.id}
                      className="p-1.5 rounded-lg bg-slate-900 border border-violet-500/30 hover:border-violet-400 transition text-[11px] group cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-white truncate max-w-[100px]">
                          {post.title || 'Scheduled Post'}
                        </span>
                        <span className="text-[9px] text-violet-300 font-mono">
                          {post.scheduled_at ? new Date(post.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-[9px] text-slate-400 mt-1 capitalize">
                        {post.target_platforms.map((p) => (
                          <span key={p} className="bg-slate-800 px-1 rounded text-slate-300">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Scheduled Posts Detailed Queue Cards */}
      <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Upcoming Scheduled Distributions</h3>
            <p className="text-xs text-slate-400">Posts waiting in the persistent background queue</p>
          </div>
          <span className="text-xs text-violet-400 font-semibold">
            {scheduledPosts.length} post(s) queued
          </span>
        </div>

        <div className="space-y-3">
          {scheduledPosts.map((post) => (
            <div
              key={post.id}
              className="p-4 rounded-xl bg-[#090D16] border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                {post.cover_image_url && (
                  <img
                    src={post.cover_image_url}
                    alt="Cover"
                    className="w-12 h-12 rounded-xl object-cover border border-slate-700 shrink-0"
                  />
                )}
                <div>
                  <h4 className="text-sm font-bold text-white">{post.title || 'Cross-Platform Post'}</h4>
                  <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">{post.content}</p>
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
                    <span className="text-blue-400 font-semibold flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.scheduled_at ? formatDate(post.scheduled_at) : 'Scheduled'}
                    </span>
                    <span>•</span>
                    <span className="capitalize font-mono">
                      Target: {post.target_platforms.join(', ')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => duplicatePost(post.id)}
                  className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition"
                  title="Duplicate Post"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => deletePost(post.id)}
                  className="p-2 rounded-lg bg-slate-900 hover:bg-rose-950 text-slate-300 hover:text-rose-400 border border-slate-800 transition"
                  title="Cancel & Delete Post"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}

          {scheduledPosts.length === 0 && (
            <div className="text-center py-10 border border-dashed border-slate-800 rounded-xl">
              <CalendarIcon className="h-8 w-8 text-slate-600 mx-auto mb-2" />
              <p className="text-xs text-slate-400">No scheduled posts found in this timeframe.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

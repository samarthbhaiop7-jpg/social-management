'use client';

import React, { useState } from 'react';
import {
  ListOrdered,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ExternalLink,
  ShieldCheck,
  Search,
  Filter,
  Eye,
  ArrowRight,
  Terminal,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { PublishingJob, PublishingJobStatus } from '@/types';
import { formatDate } from '@/lib/utils';

export default function PublishingQueuePage() {
  const { publishingJobs, retryJob, addToast } = useApp();

  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Inspection modal
  const [inspectedJob, setInspectedJob] = useState<PublishingJob | null>(null);

  const totalJobs = publishingJobs.length;
  const publishedJobs = publishingJobs.filter((j) => j.status === 'published').length;
  const failedJobs = publishingJobs.filter((j) => j.status === 'failed').length;
  const scheduledJobs = publishingJobs.filter((j) => j.status === 'scheduled').length;
  const inProgressJobs = publishingJobs.filter(
    (j) => j.status === 'queued' || j.status === 'uploading' || j.status === 'processing'
  ).length;

  const filteredJobs = publishingJobs.filter((job) => {
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    const matchesPlatform = platformFilter === 'all' || job.platform === platformFilter;
    const matchesSearch =
      (job.post?.title && job.post.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (job.account?.account_name && job.account.account_name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      job.idempotency_key.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesPlatform && matchesSearch;
  });

  const handleRetryAllFailed = async () => {
    const failedList = publishingJobs.filter((j) => j.status === 'failed');
    if (failedList.length === 0) return;

    addToast('info', 'Retrying Failed Jobs', `Dispatched retry sequence for ${failedList.length} jobs.`);
    for (const job of failedList) {
      await retryJob(job.id);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-2">
            <ShieldCheck className="h-3.5 w-3.5 text-violet-400" />
            <span>Idempotency-Safe Background Queue • Asynchronous Worker Engine</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Publishing Queue & Delivery Engine</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Track independent job delivery per social media account with automated backoff, retry logs, and live URLs.
          </p>
        </div>

        {failedJobs > 0 && (
          <button
            onClick={handleRetryAllFailed}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition flex items-center gap-1.5 shadow-md shadow-rose-950/40"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Retry All Failed ({failedJobs})
          </button>
        )}
      </div>

      {/* KPI Status Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-4 rounded-xl bg-[#0F1629] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium">Total Jobs</div>
          <div className="text-xl font-bold text-white mt-1">{totalJobs}</div>
        </div>
        <div className="p-4 rounded-xl bg-[#0F1629] border border-slate-800">
          <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" /> Published
          </div>
          <div className="text-xl font-bold text-emerald-400 mt-1">{publishedJobs}</div>
        </div>
        <div className="p-4 rounded-xl bg-[#0F1629] border border-slate-800">
          <div className="text-[11px] text-blue-400 font-medium flex items-center gap-1">
            <Clock className="h-3 w-3" /> Scheduled
          </div>
          <div className="text-xl font-bold text-blue-400 mt-1">{scheduledJobs}</div>
        </div>
        <div className="p-4 rounded-xl bg-[#0F1629] border border-slate-800">
          <div className="text-[11px] text-violet-400 font-medium flex items-center gap-1">
            <RefreshCw className="h-3 w-3 animate-spin" /> In Progress
          </div>
          <div className="text-xl font-bold text-violet-400 mt-1">{inProgressJobs}</div>
        </div>
        <div className="p-4 rounded-xl bg-[#0F1629] border border-slate-800">
          <div className="text-[11px] text-rose-400 font-medium flex items-center gap-1">
            <AlertTriangle className="h-3 w-3" /> Failed
          </div>
          <div className="text-xl font-bold text-rose-400 mt-1">{failedJobs}</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search post, account, or idempotency key..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
              />
            </div>

            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              className="px-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-300 focus:outline-none focus:border-violet-500 capitalize"
            >
              <option value="all">All Channels</option>
              <option value="instagram">Instagram</option>
              <option value="twitter">X / Twitter</option>
              <option value="linkedin">LinkedIn</option>
              <option value="youtube">YouTube</option>
              <option value="tiktok">TikTok</option>
              <option value="pinterest">Pinterest</option>
              <option value="facebook">Facebook</option>
            </select>
          </div>

          {/* Status Tabs */}
          <div className="flex items-center gap-1 bg-[#090D16] p-1 rounded-xl border border-slate-800 text-xs overflow-x-auto w-full sm:w-auto">
            {['all', 'published', 'scheduled', 'failed'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded-lg capitalize font-semibold transition whitespace-nowrap ${
                  statusFilter === st
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Jobs List */}
        <div className="space-y-3">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 transition ${
                job.status === 'failed'
                  ? 'bg-rose-950/20 border-rose-800/40'
                  : 'bg-[#090D16] border-slate-800/80 hover:border-slate-700'
              }`}
            >
              {/* Left Details */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-sm shrink-0">
                  {job.platform === 'instagram' && '📸'}
                  {job.platform === 'twitter' && '𝕏'}
                  {job.platform === 'youtube' && '▶️'}
                  {job.platform === 'tiktok' && '🎵'}
                  {job.platform === 'linkedin' && '💼'}
                  {job.platform === 'facebook' && '📘'}
                  {job.platform === 'pinterest' && '📌'}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">
                      {job.post?.title || 'Omnichannel Distribution Post'}
                    </h4>
                    <span className="text-[10px] font-mono bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded">
                      Key: {job.idempotency_key.slice(0, 18)}...
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-1">
                    <span className="font-semibold text-slate-300">
                      Target: {job.account?.account_name || job.platform}
                    </span>
                    <span>•</span>
                    <span>Created: {formatDate(job.created_at)}</span>
                    {job.completed_at && (
                      <>
                        <span>•</span>
                        <span>Completed: {formatDate(job.completed_at)}</span>
                      </>
                    )}
                  </div>

                  {job.error_message && (
                    <div className="mt-2 text-xs text-rose-300 bg-rose-950/50 p-2.5 rounded-lg border border-rose-900/50 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
                      <span>{job.error_message}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Status & Actions */}
              <div className="flex items-center gap-2.5 shrink-0">
                {/* Status Badges */}
                {job.status === 'published' && (
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-3 py-1 rounded-lg flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Published
                  </span>
                )}
                {job.status === 'scheduled' && (
                  <span className="text-xs font-semibold text-blue-400 bg-blue-950/60 border border-blue-800/40 px-3 py-1 rounded-lg flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" /> Scheduled
                  </span>
                )}
                {job.status === 'processing' && (
                  <span className="text-xs font-semibold text-violet-400 bg-violet-950/60 border border-violet-800/40 px-3 py-1 rounded-lg flex items-center gap-1.5 animate-pulse">
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" /> Publishing...
                  </span>
                )}
                {job.status === 'failed' && (
                  <span className="text-xs font-semibold text-rose-400 bg-rose-950/80 border border-rose-800/60 px-3 py-1 rounded-lg flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5" /> Failed
                  </span>
                )}

                {/* Live Post Link if published */}
                {job.provider_post_url && (
                  <a
                    href={job.provider_post_url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition"
                    title="View Live Post"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                {/* Inspect Details Button */}
                <button
                  onClick={() => setInspectedJob(job)}
                  className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition"
                  title="Inspect API Logs"
                >
                  <Eye className="h-4 w-4" />
                </button>

                {/* Retry action if failed */}
                {job.status === 'failed' && (
                  <button
                    onClick={() => retryJob(job.id)}
                    className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition flex items-center gap-1.5 shadow-sm"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Retry Job
                  </button>
                )}
              </div>
            </div>
          ))}

          {filteredJobs.length === 0 && (
            <div className="text-center py-12 border border-dashed border-slate-800 rounded-xl">
              <ListOrdered className="h-8 w-8 text-slate-600 mx-auto mb-2" />
              <p className="text-xs text-slate-400">No publishing jobs found matching your filters.</p>
            </div>
          )}
        </div>
      </div>

      {/* INSPECTION MODAL: Raw API & Payload Logs */}
      {inspectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
          <div className="max-w-xl w-full bg-[#0F1629] border border-slate-700 rounded-2xl p-6 shadow-2xl relative space-y-4 max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setInspectedJob(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-xs px-2 py-1 rounded"
            >
              ✕
            </button>

            <div className="flex items-center gap-3">
              <Terminal className="h-6 w-6 text-violet-400" />
              <div>
                <h3 className="text-base font-bold text-white">Publishing Job Audit Log</h3>
                <p className="text-xs text-slate-400 font-mono">Job ID: {inspectedJob.id}</p>
              </div>
            </div>

            <div className="space-y-3 text-xs bg-[#090D16] p-4 rounded-xl border border-slate-800 font-mono text-slate-300">
              <div>
                <span className="text-slate-500">Platform: </span>
                <span className="text-violet-400 font-bold">{inspectedJob.platform}</span>
              </div>
              <div>
                <span className="text-slate-500">Idempotency Key: </span>
                <span className="text-white">{inspectedJob.idempotency_key}</span>
              </div>
              <div>
                <span className="text-slate-500">Delivery Status: </span>
                <span
                  className={
                    inspectedJob.status === 'published'
                      ? 'text-emerald-400 font-bold'
                      : inspectedJob.status === 'failed'
                      ? 'text-rose-400 font-bold'
                      : 'text-blue-400 font-bold'
                  }
                >
                  {inspectedJob.status.toUpperCase()}
                </span>
              </div>
              <div>
                <span className="text-slate-500">Provider Post ID: </span>
                <span className="text-slate-300">{inspectedJob.provider_post_id || 'null'}</span>
              </div>
              <div>
                <span className="text-slate-500">Provider URL: </span>
                <span className="text-blue-400 underline">{inspectedJob.provider_post_url || 'null'}</span>
              </div>
              <div>
                <span className="text-slate-500">Retry Counter: </span>
                <span>{inspectedJob.retry_count} of {inspectedJob.max_retries} attempts</span>
              </div>
              {inspectedJob.error_message && (
                <div>
                  <span className="text-rose-400 font-bold">Error Message: </span>
                  <div className="mt-1 text-rose-300 bg-rose-950/40 p-2 rounded border border-rose-900/40">
                    {inspectedJob.error_message}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => setInspectedJob(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

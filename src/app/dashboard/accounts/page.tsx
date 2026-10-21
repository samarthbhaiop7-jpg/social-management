'use client';

import React, { useState } from 'react';
import {
  Users,
  Plus,
  RefreshCw,
  Trash2,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Info,
  KeyRound,
  Search,
  Filter,
  Check,
  X,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SocialPlatform, SocialAccount } from '@/types';
import { formatDate } from '@/lib/utils';

export default function ConnectedAccountsPage() {
  const { socialAccounts, connectAccount, disconnectAccount, reconnectAccount, addToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Modals
  const [selectedProviderGuide, setSelectedProviderGuide] = useState<SocialPlatform | null>(null);
  const [connectModalPlatform, setConnectModalPlatform] = useState<SocialPlatform | null>(null);
  const [newAccountName, setNewAccountName] = useState('');
  const [newAccountHandle, setNewAccountHandle] = useState('');
  const [newAccountType, setNewAccountType] = useState('creator');

  const providerConfigs: {
    platform: SocialPlatform;
    name: string;
    icon: string;
    apiName: string;
    description: string;
    scopes: string[];
    docsUrl: string;
    envVars: string[];
  }[] = [
    {
      platform: 'instagram',
      name: 'Instagram',
      icon: '📸',
      apiName: 'Meta Graph API v21.0',
      description: 'Publish Reels, Single Images, Carousels, and track account insights.',
      scopes: ['instagram_basic', 'instagram_content_publish', 'instagram_manage_insights'],
      docsUrl: 'https://developers.facebook.com/docs/instagram-platform',
      envVars: ['META_CLIENT_ID', 'META_CLIENT_SECRET', 'META_REDIRECT_URI'],
    },
    {
      platform: 'facebook',
      name: 'Facebook Pages',
      icon: '📘',
      apiName: 'Facebook Pages API',
      description: 'Distribute video feeds, images, and community posts across managed business pages.',
      scopes: ['pages_show_list', 'pages_read_engagement', 'pages_manage_posts'],
      docsUrl: 'https://developers.facebook.com/docs/pages-api',
      envVars: ['META_CLIENT_ID', 'META_CLIENT_SECRET'],
    },
    {
      platform: 'twitter',
      name: 'X (Twitter)',
      icon: '𝕏',
      apiName: 'X API v2 (Tweets & Media)',
      description: 'Post tweets, multi-image cards, threads, and short video clips with OAuth 2.0 PKCE.',
      scopes: ['tweet.read', 'tweet.write', 'users.read', 'offline.access'],
      docsUrl: 'https://developer.x.com/en/docs/x-api',
      envVars: ['TWITTER_CLIENT_ID', 'TWITTER_CLIENT_SECRET'],
    },
    {
      platform: 'youtube',
      name: 'YouTube',
      icon: '▶️',
      apiName: 'YouTube Data API v3',
      description: 'Upload YouTube Shorts and high-resolution video content directly to verified channels.',
      scopes: ['https://www.googleapis.com/auth/youtube.upload', 'https://www.googleapis.com/auth/youtube.readonly'],
      docsUrl: 'https://developers.google.com/youtube/v3',
      envVars: ['GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET'],
    },
    {
      platform: 'tiktok',
      name: 'TikTok',
      icon: '🎵',
      apiName: 'TikTok Content Posting API',
      description: 'Direct video publishing to TikTok Creator and Business profiles with caption tags.',
      scopes: ['video.upload', 'video.publish', 'user.info.basic'],
      docsUrl: 'https://developers.tiktok.com/doc/content-posting-api-get-started',
      envVars: ['TIKTOK_CLIENT_KEY', 'TIKTOK_CLIENT_SECRET'],
    },
    {
      platform: 'linkedin',
      name: 'LinkedIn',
      icon: '💼',
      apiName: 'LinkedIn Share & UGC API',
      description: 'Distribute articles, thought-leadership updates, and company page posts.',
      scopes: ['w_member_social', 'r_organization_social', 'w_organization_social'],
      docsUrl: 'https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/share-on-linkedin',
      envVars: ['LINKEDIN_CLIENT_ID', 'LINKEDIN_CLIENT_SECRET'],
    },
    {
      platform: 'pinterest',
      name: 'Pinterest',
      icon: '📌',
      apiName: 'Pinterest API v5',
      description: 'Publish Pins with destination links, titles, boards, and high-res media.',
      scopes: ['boards:read', 'pins:read', 'pins:write'],
      docsUrl: 'https://developers.pinterest.com/docs/api/v5/',
      envVars: ['PINTEREST_APP_ID', 'PINTEREST_APP_SECRET'],
    },
  ];

  const filteredAccounts = socialAccounts.filter((acc) => {
    const matchesSearch =
      acc.account_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (acc.account_handle && acc.account_handle.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesPlatform = platformFilter === 'all' || acc.platform === platformFilter;
    const matchesStatus = statusFilter === 'all' || acc.status === statusFilter;
    return matchesSearch && matchesPlatform && matchesStatus;
  });

  const handleOpenConnect = (platform: SocialPlatform) => {
    setConnectModalPlatform(platform);
    setNewAccountName('');
    setNewAccountHandle('');
  };

  const handleConfirmConnect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!connectModalPlatform || !newAccountName) return;

    connectAccount(connectModalPlatform, {
      account_name: newAccountName,
      account_handle: newAccountHandle.startsWith('@') ? newAccountHandle : `@${newAccountHandle}`,
      account_type: newAccountType,
    });

    setConnectModalPlatform(null);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Connected Social Accounts</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage official OAuth 2.0 integrations across Instagram, X, YouTube, TikTok, LinkedIn, Facebook, and Pinterest.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-violet-950/60 border border-violet-500/30 text-violet-300">
            {socialAccounts.length} Connected Accounts
          </span>
        </div>
      </div>

      {/* Provider Integration Cards Strip */}
      <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-white">Supported Platform Integrations</h2>
            <p className="text-xs text-slate-400">Click a platform to initiate official OAuth or view API setup requirements</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {providerConfigs.map((cfg) => {
            const countForPlatform = socialAccounts.filter((a) => a.platform === cfg.platform).length;
            return (
              <div
                key={cfg.platform}
                className="p-4 rounded-xl bg-[#090D16] border border-slate-800 flex flex-col justify-between hover:border-violet-500/40 transition group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{cfg.icon}</span>
                      <div>
                        <h3 className="text-sm font-bold text-white group-hover:text-violet-300 transition">
                          {cfg.name}
                        </h3>
                        <span className="text-[10px] text-slate-500 font-mono">{cfg.apiName}</span>
                      </div>
                    </div>
                    {countForPlatform > 0 && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-600/20 text-violet-300 border border-violet-500/30">
                        {countForPlatform} linked
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-2 leading-relaxed">
                    {cfg.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedProviderGuide(cfg.platform)}
                    className="text-[11px] text-slate-400 hover:text-slate-200 flex items-center gap-1 transition"
                  >
                    <Info className="h-3 w-3" /> Setup Guide
                  </button>
                  <button
                    onClick={() => handleOpenConnect(cfg.platform)}
                    className="px-3 py-1 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs transition flex items-center gap-1 shadow-sm"
                  >
                    <Plus className="h-3 w-3" /> Connect
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Account Management & Filter Bar */}
      <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search account name or handle..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-violet-500"
              />
            </div>

            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              className="px-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-300 focus:outline-none focus:border-violet-500"
            >
              <option value="all">All Platforms</option>
              <option value="instagram">Instagram</option>
              <option value="twitter">X / Twitter</option>
              <option value="youtube">YouTube</option>
              <option value="tiktok">TikTok</option>
              <option value="linkedin">LinkedIn</option>
              <option value="facebook">Facebook</option>
              <option value="pinterest">Pinterest</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-300 focus:outline-none focus:border-violet-500"
            >
              <option value="all">All Statuses</option>
              <option value="connected">Connected</option>
              <option value="needs_reconnection">Needs Reconnection</option>
            </select>
          </div>

          <div className="text-xs text-slate-400">
            Showing <span className="font-semibold text-white">{filteredAccounts.length}</span> of {socialAccounts.length} accounts
          </div>
        </div>

        {/* Accounts Table / Cards List */}
        <div className="space-y-3">
          {filteredAccounts.map((account) => (
            <div
              key={account.id}
              className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 transition ${
                account.status === 'connected'
                  ? 'bg-[#090D16] border-slate-800/80 hover:border-slate-700'
                  : 'bg-rose-950/20 border-rose-800/40'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <img
                  src={
                    account.profile_picture_url ||
                    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80'
                  }
                  alt={account.account_name}
                  className="w-11 h-11 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{account.account_name}</span>
                    <span className="text-xs text-slate-400 font-mono">{account.account_handle}</span>
                    <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {account.account_type}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-[11px] text-slate-400 mt-1">
                    <span className="capitalize font-semibold text-violet-400">{account.platform}</span>
                    <span>•</span>
                    <span>
                      Last published:{' '}
                      {account.last_published_at ? formatDate(account.last_published_at) : 'Never'}
                    </span>
                    <span>•</span>
                    <span>Permissions: {account.permissions.length} granted</span>
                  </div>
                  {account.last_error_message && (
                    <div className="mt-2 text-xs text-rose-300 bg-rose-950/40 p-2 rounded border border-rose-900/40 flex items-center gap-1.5">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                      <span>{account.last_error_message}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                {account.status === 'needs_reconnection' ? (
                  <button
                    onClick={() => reconnectAccount(account.id)}
                    className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition flex items-center gap-1.5"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Reconnect OAuth
                  </button>
                ) : (
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-3 py-1 rounded-lg flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Active Token
                  </span>
                )}

                <button
                  onClick={() => disconnectAccount(account.id)}
                  className="p-2 rounded-lg bg-slate-900 hover:bg-rose-950 text-slate-400 hover:text-rose-300 border border-slate-800 transition"
                  title="Disconnect Channel"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}

          {filteredAccounts.length === 0 && (
            <div className="text-center py-12 border border-dashed border-slate-800 rounded-xl">
              <Users className="h-8 w-8 text-slate-600 mx-auto mb-2" />
              <p className="text-xs text-slate-400">No social accounts found matching your filters.</p>
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: Connect Account Flow */}
      {connectModalPlatform && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
          <div className="max-w-md w-full bg-[#0F1629] border border-slate-700 rounded-2xl p-6 shadow-2xl relative">
            <button
              onClick={() => setConnectModalPlatform(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-xs px-2 py-1 rounded"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-violet-600/20 text-violet-400 flex items-center justify-center text-xl">
                {providerConfigs.find((p) => p.platform === connectModalPlatform)?.icon}
              </div>
              <div>
                <h3 className="text-base font-bold text-white capitalize">
                  Connect {connectModalPlatform} Account
                </h3>
                <p className="text-xs text-slate-400">Official OAuth 2.0 Authorization Flow</p>
              </div>
            </div>

            <form onSubmit={handleConfirmConnect} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Account Display Name
                </label>
                <input
                  type="text"
                  required
                  value={newAccountName}
                  onChange={(e) => setNewAccountName(e.target.value)}
                  placeholder="e.g. Apex Marketing Official"
                  className="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Account Handle
                </label>
                <input
                  type="text"
                  required
                  value={newAccountHandle}
                  onChange={(e) => setNewAccountHandle(e.target.value)}
                  placeholder="e.g. @apexmarketing"
                  className="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Account Category
                </label>
                <select
                  value={newAccountType}
                  onChange={(e) => setNewAccountType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                >
                  <option value="creator">Creator Profile</option>
                  <option value="business">Business Page / Brand</option>
                  <option value="personal">Personal Account</option>
                </select>
              </div>

              <div className="p-3 rounded-lg bg-violet-950/30 border border-violet-800/40 text-[11px] text-violet-300 leading-relaxed">
                <span className="font-semibold">Security Note:</span> In production, clicking below redirects to the official {connectModalPlatform} OAuth dialog. Your access token is encrypted with AES-256 server-side.
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setConnectModalPlatform(null)}
                  className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs shadow-md shadow-violet-600/30 transition"
                >
                  Authorize & Connect Channel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Provider Setup Instructions Guide */}
      {selectedProviderGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
          <div className="max-w-xl w-full bg-[#0F1629] border border-slate-700 rounded-2xl p-6 shadow-2xl relative max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setSelectedProviderGuide(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-xs px-2 py-1 rounded"
            >
              ✕
            </button>

            {(() => {
              const cfg = providerConfigs.find((p) => p.platform === selectedProviderGuide)!;
              return (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{cfg.icon}</span>
                    <div>
                      <h3 className="text-lg font-bold text-white">{cfg.name} Integration Guide</h3>
                      <p className="text-xs text-slate-400 font-mono">{cfg.apiName}</p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-slate-300 leading-relaxed border-t border-slate-800 pt-3">
                    <h4 className="font-bold text-white text-sm">How to Configure in Production:</h4>
                    <ol className="list-decimal list-inside space-y-2 text-slate-300 pl-1">
                      <li>
                        Create an app at the official{' '}
                        <a
                          href={cfg.docsUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-violet-400 hover:underline inline-flex items-center gap-1"
                        >
                          developer portal <ExternalLink className="h-3 w-3" />
                        </a>.
                      </li>
                      <li>
                        Set your OAuth redirect URL to:{' '}
                        <code className="text-violet-300 bg-slate-900 px-2 py-0.5 rounded font-mono">
                          {typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'}
                          /api/auth/callback/{cfg.platform}
                        </code>
                      </li>
                      <li>
                        Request the required scopes:{' '}
                        <div className="mt-1 flex flex-wrap gap-1">
                          {cfg.scopes.map((s) => (
                            <span
                              key={s}
                              className="text-[10px] font-mono bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </li>
                      <li>
                        Add the generated Client credentials to your server environment variables:
                        <div className="mt-1 space-y-1 font-mono text-[11px] bg-[#090D16] p-3 rounded-lg border border-slate-800 text-slate-400">
                          {cfg.envVars.map((v) => (
                            <div key={v}>
                              <span className="text-violet-400">{v}</span>=your_credential_here
                            </div>
                          ))}
                        </div>
                      </li>
                    </ol>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex justify-end">
                    <button
                      onClick={() => setSelectedProviderGuide(null)}
                      className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs"
                    >
                      Close Guide
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}

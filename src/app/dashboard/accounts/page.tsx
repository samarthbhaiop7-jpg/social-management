'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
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
  Search,
  Check,
  X,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SocialPlatform, SocialAccount } from '@/types';
import { formatDate } from '@/lib/utils';
import {
  InstagramIcon,
  TwitterIcon,
  LinkedInIcon,
  YouTubeIcon,
  TikTokIcon,
  FacebookIcon,
  PinterestIcon,
} from '@/components/icons/PlatformIcons';

function PlatformMiniIcon({ platform }: { platform: string }) {
  switch (platform.toLowerCase()) {
    case 'instagram':
      return <InstagramIcon className="w-4 h-4 text-[#E1306C]" />;
    case 'twitter':
    case 'x':
      return <TwitterIcon className="w-4 h-4 text-slate-800" />;
    case 'linkedin':
      return <LinkedInIcon className="w-4 h-4 text-[#0A66C2]" />;
    case 'youtube':
      return <YouTubeIcon className="w-4 h-4 text-[#FF0000]" />;
    case 'tiktok':
      return <TikTokIcon className="w-4 h-4 text-black" />;
    case 'facebook':
      return <FacebookIcon className="w-4 h-4 text-[#1877F2]" />;
    case 'pinterest':
      return <PinterestIcon className="w-4 h-4 text-[#E60023]" />;
    default:
      return <span className="text-sm">🌐</span>;
  }
}

function ConnectedAccountsContent() {
  const searchParams = useSearchParams();
  const { socialAccounts, connectAccount, disconnectAccount, reconnectAccount, addToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Modals & Banners
  const [selectedProviderGuide, setSelectedProviderGuide] = useState<SocialPlatform | null>(null);
  const [connectModalPlatform, setConnectModalPlatform] = useState<SocialPlatform | null>(null);
  const [newAccountName, setNewAccountName] = useState('');
  const [newAccountHandle, setNewAccountHandle] = useState('');
  const [newAccountType, setNewAccountType] = useState('creator');
  const [oauthBannerError, setOauthBannerError] = useState<{ code: string; message: string } | null>(null);
  const [oauthBannerSuccess, setOauthBannerSuccess] = useState<string | null>(null);

  // Detect OAuth redirect callbacks from Meta/Instagram or other providers
  useEffect(() => {
    if (!searchParams) return;
    const connected = searchParams.get('connected');
    const error = searchParams.get('error');
    const message = searchParams.get('message');

    if (connected === 'instagram' || connected === 'youtube') {
      const platformKey = connected as SocialPlatform;
      const isInstagram = connected === 'instagram';
      const defaultName = isInstagram ? 'Instagram Account' : 'YouTube Channel';
      const defaultHandle = isInstagram ? '@instagram' : '@youtube';
      const accountName = searchParams.get('account_name') || defaultName;
      const rawHandle = searchParams.get('account_handle') || defaultHandle;
      const accountHandle = rawHandle.startsWith('@') ? rawHandle : `@${rawHandle}`;
      const avatar = searchParams.get('avatar') || '';
      const accountId = searchParams.get('account_id') || `${connected}-${Date.now()}`;

      connectAccount(platformKey, {
        account_name: accountName,
        account_handle: accountHandle,
        profile_picture_url: avatar || undefined,
        platform_account_id: accountId,
        account_type: 'creator',
        status: 'connected',
      });

      const providerLabel = isInstagram ? 'Meta / Instagram' : 'Google / YouTube';
      const toastTitle = isInstagram ? 'Instagram Account Connected!' : 'YouTube Channel Connected!';
      setOauthBannerSuccess(`Successfully authorized ${accountName} (${accountHandle}) via ${providerLabel} OAuth.`);
      addToast('success', toastTitle, `Linked ${accountHandle} successfully.`);
      window.history.replaceState({}, '', '/dashboard/accounts');
    } else if (error) {
      const decodedMessage = message ? decodeURIComponent(message) : 'Meta OAuth authorization was not completed.';
      setOauthBannerError({
        code: error,
        message: decodedMessage,
      });
      addToast('error', 'Authorization Incomplete', decodedMessage);
      window.history.replaceState({}, '', '/dashboard/accounts');
    }
  }, [searchParams, connectAccount, addToast]);

  const providerConfigs: {
    platform: SocialPlatform;
    name: string;
    icon: string;
    apiName: string;
    description: string;
    scopes: string[];
    docsUrl: string;
    oauthUrl?: string;
  }[] = [
    {
      platform: 'instagram',
      name: 'Instagram Business / Creator',
      icon: '📸',
      apiName: 'Instagram API (Login for Business)',
      description: 'Publish Reels, Single Images, Carousels, and track account insights directly with your Instagram account.',
      scopes: [
        'instagram_business_basic',
        'instagram_business_content_publish',
        'instagram_business_manage_messages',
        'instagram_business_manage_comments',
      ],
      docsUrl: 'https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login',
      oauthUrl: '/api/auth/instagram',
    },
    {
      platform: 'facebook',
      name: 'Facebook Pages',
      icon: '📘',
      apiName: 'Facebook Pages API',
      description: 'Distribute video feeds, images, and community posts across managed business pages.',
      scopes: ['pages_show_list', 'pages_read_engagement', 'pages_manage_posts'],
      docsUrl: 'https://developers.facebook.com/docs/pages-api',
      oauthUrl: '/api/auth/facebook',
    },
    {
      platform: 'twitter',
      name: 'X (Twitter)',
      icon: '𝕏',
      apiName: 'X API v2 (Tweets & Media)',
      description: 'Post tweets, multi-image cards, threads, and short video clips with OAuth 2.0 PKCE.',
      scopes: ['tweet.read', 'tweet.write', 'users.read', 'offline.access'],
      docsUrl: 'https://developer.x.com/en/docs/x-api',
      oauthUrl: '/api/auth/twitter',
    },
    {
      platform: 'youtube',
      name: 'YouTube',
      icon: '▶️',
      apiName: 'YouTube Data API v3',
      description: 'Upload YouTube Shorts and high-resolution video content directly to verified channels.',
      scopes: ['https://www.googleapis.com/auth/youtube.upload', 'https://www.googleapis.com/auth/youtube.readonly'],
      docsUrl: 'https://developers.google.com/youtube/v3',
      oauthUrl: '/api/auth/youtube',
    },
    {
      platform: 'tiktok',
      name: 'TikTok',
      icon: '🎵',
      apiName: 'TikTok Content Posting API',
      description: 'Direct video publishing to TikTok Creator and Business profiles with caption tags.',
      scopes: ['video.upload', 'video.publish', 'user.info.basic'],
      docsUrl: 'https://developers.tiktok.com/doc/content-posting-api-get-started',
      oauthUrl: '/api/auth/tiktok',
    },
    {
      platform: 'linkedin',
      name: 'LinkedIn',
      icon: '💼',
      apiName: 'LinkedIn Share & UGC API',
      description: 'Distribute articles, thought-leadership updates, and company page posts.',
      scopes: ['w_member_social', 'r_organization_social', 'w_organization_social'],
      docsUrl: 'https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/share-on-linkedin',
      oauthUrl: '/api/auth/linkedin',
    },
    {
      platform: 'pinterest',
      name: 'Pinterest',
      icon: '📌',
      apiName: 'Pinterest API v5',
      description: 'Publish Pins with destination links, titles, boards, and high-res media.',
      scopes: ['boards:read', 'pins:read', 'pins:write'],
      docsUrl: 'https://developers.pinterest.com/docs/api/v5/',
      oauthUrl: '/api/auth/pinterest',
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

  const handleConfirmManualConnect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!connectModalPlatform || !newAccountName) return;

    connectAccount(connectModalPlatform, {
      account_name: newAccountName,
      account_handle: newAccountHandle.startsWith('@') ? newAccountHandle : `@${newAccountHandle}`,
      account_type: newAccountType,
      status: 'connected',
    });

    addToast('success', 'Account Connected', `Linked ${newAccountName} (${connectModalPlatform})`);
    setConnectModalPlatform(null);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Connected Channels
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage official OAuth 2.0 integrations across Instagram, Facebook, X, YouTube, TikTok, LinkedIn, and Pinterest.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#E8F5E9] text-[#1B5E20] border border-[#2E7D5B]/20">
            {socialAccounts.filter((a) => a.status === 'connected').length} Active Channels
          </span>
        </div>
      </div>

      {/* Success Notification Banner */}
      {oauthBannerSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span className="font-medium">{oauthBannerSuccess}</span>
          </div>
          <button
            type="button"
            onClick={() => setOauthBannerSuccess(null)}
            className="text-emerald-700 hover:text-emerald-900 text-xs p-1"
          >
            ✕
          </button>
        </div>
      )}

      {/* Error Alert Banner */}
      {oauthBannerError && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
            <div>
              <p className="font-bold text-rose-800">
                OAuth Authorization Notice ({oauthBannerError.code})
              </p>
              <p className="mt-1 text-rose-700 leading-relaxed font-normal">
                {oauthBannerError.message}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOauthBannerError(null)}
            className="text-rose-600 hover:text-rose-800 p-1"
          >
            ✕
          </button>
        </div>
      )}

      {/* Provider Integration Cards Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
        <div className="flex items-center justify-between mb-3.5">
          <div>
            <h2 className="text-sm font-bold text-slate-900 tracking-tight">
              Supported Platform Integrations
            </h2>
            <p className="text-xs text-slate-500">
              Select a platform to launch official OAuth authorization
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {providerConfigs.map((cfg) => {
            const countForPlatform = socialAccounts.filter(
              (a) => a.platform === cfg.platform && a.status === 'connected'
            ).length;
            const isInstagram = cfg.platform === 'instagram';

            return (
              <div
                key={cfg.platform}
                className="p-3.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50/40 flex flex-col justify-between transition group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{cfg.icon}</span>
                      <div>
                        <h3 className="text-xs font-bold text-slate-800">
                          {cfg.name}
                        </h3>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {cfg.apiName}
                        </span>
                      </div>
                    </div>
                    {countForPlatform > 0 && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E8F5E9] text-[#1B5E20] border border-[#2E7D5B]/20">
                        {countForPlatform} active
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                    {cfg.description}
                  </p>
                </div>

                <div className="mt-3.5 pt-2.5 border-t border-slate-200 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProviderGuide(cfg.platform)}
                    className="text-[11px] text-slate-500 hover:text-slate-800 flex items-center gap-1 transition"
                  >
                    <Info className="h-3 w-3" /> Info
                  </button>

                  {cfg.oauthUrl ? (
                    <a
                      href={cfg.oauthUrl}
                      className={`px-3 py-1 rounded-lg text-white font-semibold text-xs transition flex items-center gap-1 shadow-xs ${
                        isInstagram
                          ? 'bg-[#2E7D5B] hover:bg-[#25684A]'
                          : cfg.platform === 'youtube'
                          ? 'bg-[#FF0000] hover:bg-[#CC0000]'
                          : 'bg-slate-800 hover:bg-slate-700'
                      }`}
                      title={`Connect with ${cfg.name} via official OAuth`}
                    >
                      <Plus className="h-3 w-3" /> Connect
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOpenConnect(cfg.platform)}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition flex items-center gap-1 shadow-xs"
                    >
                      <Plus className="h-3 w-3" /> Connect
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Account Management & Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative w-full sm:w-60">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search accounts..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#2E7D5B]"
              />
            </div>

            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#2E7D5B]"
            >
              <option value="all">All Channels</option>
              <option value="instagram">Instagram</option>
              <option value="facebook">Facebook</option>
              <option value="twitter">X / Twitter</option>
              <option value="youtube">YouTube</option>
              <option value="tiktok">TikTok</option>
              <option value="linkedin">LinkedIn</option>
              <option value="pinterest">Pinterest</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#2E7D5B]"
            >
              <option value="all">All Statuses</option>
              <option value="connected">Active</option>
              <option value="needs_reconnection">Needs Reconnection</option>
            </select>
          </div>

          <div className="text-xs text-slate-500">
            Showing <span className="font-semibold text-slate-800">{filteredAccounts.length}</span> of {socialAccounts.length} channels
          </div>
        </div>

        {/* Accounts Table / Cards List */}
        <div className="space-y-2.5">
          {filteredAccounts.map((account) => (
            <div
              key={account.id}
              className="p-3.5 rounded-lg border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white hover:border-slate-300 transition"
            >
              <div className="flex items-center gap-3">
                <img
                  src={
                    account.profile_picture_url ||
                    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80'
                  }
                  alt={account.account_name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-xs sm:text-sm">
                      {account.account_name}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      {account.account_handle}
                    </span>
                    <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      {account.account_type || 'Creator'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-0.5">
                    <div className="flex items-center gap-1 font-semibold text-slate-700 capitalize">
                      <PlatformMiniIcon platform={account.platform} />
                      <span>{account.platform}</span>
                    </div>
                    <span>•</span>
                    <span>
                      Last published:{' '}
                      {account.last_published_at ? formatDate(account.last_published_at) : 'Ready'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                {account.status === 'needs_reconnection' ? (
                  account.platform === 'instagram' ? (
                    <a
                      href="/api/auth/instagram"
                      className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition flex items-center gap-1.5"
                    >
                      <RefreshCw className="h-3 w-3" /> Reconnect OAuth
                    </a>
                  ) : account.platform === 'youtube' ? (
                    <a
                      href="/api/auth/youtube"
                      className="px-3 py-1 rounded-lg bg-[#FF0000] hover:bg-[#CC0000] text-white font-semibold text-xs transition flex items-center gap-1.5"
                    >
                      <RefreshCw className="h-3 w-3" /> Reconnect OAuth
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => reconnectAccount(account.id)}
                      className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition flex items-center gap-1.5"
                    >
                      <RefreshCw className="h-3 w-3" /> Reconnect
                    </button>
                  )
                ) : (
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Connected
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => disconnectAccount(account.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition border border-transparent hover:border-rose-200"
                  title="Disconnect Channel"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}

          {filteredAccounts.length === 0 && (
            <div className="text-center py-10 border border-dashed border-slate-200 rounded-lg">
              <Users className="h-7 w-7 text-slate-300 mx-auto mb-1.5" />
              <p className="text-xs font-semibold text-slate-700">No channels match your filter</p>
              <p className="text-xs text-slate-400 mt-0.5">Connect an account to get started.</p>
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: Connect Account Flow */}
      {connectModalPlatform && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-6 shadow-xl relative">
            <button
              type="button"
              onClick={() => setConnectModalPlatform(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-xs px-2 py-1 rounded"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center text-xl shrink-0">
                {providerConfigs.find((p) => p.platform === connectModalPlatform)?.icon}
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 capitalize">
                  Connect {connectModalPlatform} Channel
                </h3>
                <p className="text-xs text-slate-500">Official OAuth 2.0 Authorization</p>
              </div>
            </div>

            {connectModalPlatform === 'instagram' ? (
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-slate-700 space-y-1">
                  <div className="font-bold text-emerald-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Configured Meta App ID: 1819363402711358</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Clicking below redirects to Meta&apos;s authorization dialog. Meta will prompt you to select your Instagram Business or Creator account linked to your Facebook Page.
                  </p>
                </div>

                <a
                  href="/api/auth/instagram"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#2E7D5B] hover:bg-[#25684A] text-white font-semibold text-xs shadow-xs transition flex items-center justify-center gap-2"
                >
                  <InstagramIcon className="w-4 h-4 text-white" />
                  <span>Authorize with Instagram (Meta OAuth) →</span>
                </a>

                <div className="relative flex items-center justify-center my-3">
                  <div className="border-t border-slate-200 w-full" />
                  <span className="bg-white px-2 text-[10px] uppercase font-bold text-slate-400 absolute">
                    Or manual sandbox setup
                  </span>
                </div>

                <form onSubmit={handleConfirmManualConnect} className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Account Display Name
                    </label>
                    <input
                      type="text"
                      required
                      value={newAccountName}
                      onChange={(e) => setNewAccountName(e.target.value)}
                      placeholder="e.g. Apex Marketing Official"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#2E7D5B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Instagram Handle
                    </label>
                    <input
                      type="text"
                      required
                      value={newAccountHandle}
                      onChange={(e) => setNewAccountHandle(e.target.value)}
                      placeholder="e.g. @apexmarketing"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#2E7D5B]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition"
                  >
                    Add to Sandbox Workspace
                  </button>
                </form>
              </div>
            ) : connectModalPlatform === 'youtube' ? (
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-red-50/70 border border-red-200 text-xs text-slate-700 space-y-1">
                  <div className="font-bold text-red-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-red-600" />
                    <span>Google OAuth 2.0 &amp; YouTube Data API v3</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Clicking below redirects to Google&apos;s authorization dialog to grant video publishing and channel inspection permissions.
                  </p>
                </div>

                <a
                  href="/api/auth/youtube"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#FF0000] hover:bg-[#CC0000] text-white font-semibold text-xs shadow-xs transition flex items-center justify-center gap-2"
                >
                  <YouTubeIcon className="w-4 h-4 text-white" />
                  <span>Authorize with Google (YouTube OAuth) →</span>
                </a>

                <div className="relative flex items-center justify-center my-3">
                  <div className="border-t border-slate-200 w-full" />
                  <span className="bg-white px-2 text-[10px] uppercase font-bold text-slate-400 absolute">
                    Or manual sandbox setup
                  </span>
                </div>

                <form onSubmit={handleConfirmManualConnect} className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Channel Display Name
                    </label>
                    <input
                      type="text"
                      required
                      value={newAccountName}
                      onChange={(e) => setNewAccountName(e.target.value)}
                      placeholder="e.g. Apex Marketing Studio"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#2E7D5B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      YouTube Handle
                    </label>
                    <input
                      type="text"
                      required
                      value={newAccountHandle}
                      onChange={(e) => setNewAccountHandle(e.target.value)}
                      placeholder="e.g. @apexmarketing"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#2E7D5B]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition"
                  >
                    Add to Sandbox Workspace
                  </button>
                </form>
              </div>
            ) : (
              <form onSubmit={handleConfirmManualConnect} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Account Display Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newAccountName}
                    onChange={(e) => setNewAccountName(e.target.value)}
                    placeholder="e.g. Acme Marketing"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#2E7D5B]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Account Handle
                  </label>
                  <input
                    type="text"
                    required
                    value={newAccountHandle}
                    onChange={(e) => setNewAccountHandle(e.target.value)}
                    placeholder="e.g. @acmemarketing"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#2E7D5B]"
                  />
                </div>
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setConnectModalPlatform(null)}
                    className="px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-lg bg-[#2E7D5B] hover:bg-[#25684A] text-white font-semibold text-xs shadow-xs transition"
                  >
                    Connect Channel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* MODAL 2: Provider Setup Instructions Guide */}
      {selectedProviderGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="max-w-lg w-full bg-white border border-slate-200 rounded-2xl p-6 shadow-xl relative max-h-[85vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSelectedProviderGuide(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-xs px-2 py-1 rounded"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">
                {providerConfigs.find((p) => p.platform === selectedProviderGuide)?.icon}
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900 capitalize">
                  {selectedProviderGuide} Integration Guide
                </h3>
                <p className="text-xs text-slate-500 font-mono">
                  {providerConfigs.find((p) => p.platform === selectedProviderGuide)?.apiName}
                </p>
              </div>
            </div>

            <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="font-semibold text-slate-900 text-xs">Registered Production Redirect URI:</div>
                <div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    Authorized Redirect URI
                  </div>
                  <code className="block mt-0.5 bg-slate-200/80 text-slate-900 px-2 py-1.5 rounded font-mono text-[11px] break-all select-all font-semibold">
                    https://trendpost-ai-five.vercel.app/api/auth/callback/{selectedProviderGuide}
                  </code>
                </div>
                {typeof window !== 'undefined' && window.location.hostname === 'localhost' && (
                  <div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      Local Development URI
                    </div>
                    <code className="block mt-0.5 bg-slate-200/80 text-slate-900 px-2 py-1 rounded font-mono text-[11px] break-all select-all">
                      http://localhost:3000/api/auth/callback/{selectedProviderGuide}
                    </code>
                  </div>
                )}
                {selectedProviderGuide === 'youtube' && (
                  <p className="text-[11px] text-slate-600 pt-1 border-t border-slate-200">
                    💡 <strong>Google Cloud Console:</strong> In your OAuth 2.0 Web Client, add <code className="bg-slate-200 text-slate-900 px-1 py-0.5 rounded font-mono text-[10px] select-all">https://trendpost-ai-five.vercel.app/api/auth/callback/youtube</code> under <strong>Authorized redirect URIs</strong>. Also ensure <strong>YouTube Data API v3</strong> is enabled in API &amp; Services.
                  </p>
                )}
                {selectedProviderGuide === 'instagram' && (
                  <p className="text-[11px] text-slate-600 pt-1 border-t border-slate-200">
                    <strong>Meta App ID:</strong>{' '}
                    <code className="bg-slate-200 text-slate-900 px-1.5 py-0.5 rounded font-mono">
                      1819363402711358
                    </code>
                  </p>
                )}
              </div>

              <div>
                <h4 className="font-semibold text-slate-800 mb-1.5">Required Permissions / Scopes:</h4>
                <div className="flex flex-wrap gap-1.5">
                  {providerConfigs
                    .find((p) => p.platform === selectedProviderGuide)
                    ?.scopes.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[10px]"
                      >
                        {s}
                      </span>
                    ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <a
                  href={providerConfigs.find((p) => p.platform === selectedProviderGuide)?.docsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-[#2E7D5B] hover:underline flex items-center gap-1"
                >
                  Official Documentation <ExternalLink className="h-3 w-3" />
                </a>

                {selectedProviderGuide === 'instagram' && (
                  <a
                    href="/api/auth/instagram"
                    className="px-3.5 py-1.5 rounded-lg bg-[#2E7D5B] text-white font-semibold text-xs hover:bg-[#25684A] transition flex items-center gap-1.5 shadow-xs"
                  >
                    <span>Launch Instagram OAuth →</span>
                  </a>
                )}
                {selectedProviderGuide === 'youtube' && (
                  <a
                    href="/api/auth/youtube"
                    className="px-3.5 py-1.5 rounded-lg bg-[#FF0000] text-white font-semibold text-xs hover:bg-[#CC0000] transition flex items-center gap-1.5 shadow-xs"
                  >
                    <YouTubeIcon className="w-3.5 h-3.5 text-white" />
                    <span>Launch YouTube OAuth →</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ConnectedAccountsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 flex justify-center">
          <div className="w-6 h-6 border-2 border-[#2E7D5B]/30 border-t-[#2E7D5B] rounded-full animate-spin" />
        </div>
      }
    >
      <ConnectedAccountsContent />
    </Suspense>
  );
}

'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Workspace,
  SocialAccount,
  BrandKit,
  MediaAsset,
  Post,
  PublishingJob,
  TrendTopic,
  WorkspaceMember,
  Subscription,
  SocialPlatform,
  Profile,
} from '@/types';
import {
  initialWorkspace,
  initialBrandKit,
  initialSocialAccounts,
  initialMediaAssets,
  initialTrendTopics,
  initialPosts,
  initialPublishingJobs,
  initialWorkspaceMembers,
  initialSubscription,
} from '@/lib/mock-data';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
}

interface AppContextType {
  workspace: Workspace;
  setWorkspace: (ws: Workspace) => void;
  brandKit: BrandKit;
  updateBrandKit: (kit: Partial<BrandKit>) => void;
  socialAccounts: SocialAccount[];
  connectAccount: (platform: SocialPlatform, details: Partial<SocialAccount>) => void;
  disconnectAccount: (accountId: string) => void;
  reconnectAccount: (accountId: string) => void;
  mediaAssets: MediaAsset[];
  addMediaAsset: (asset: Omit<MediaAsset, 'id' | 'workspace_id' | 'created_at' | 'updated_at' | 'usage_count'>) => MediaAsset;
  deleteMediaAsset: (id: string) => void;
  posts: Post[];
  createPost: (postData: Partial<Post>) => { post: Post; jobs: PublishingJob[] };
  updatePost: (id: string, postData: Partial<Post>) => void;
  deletePost: (id: string) => void;
  duplicatePost: (id: string) => Post;
  publishingJobs: PublishingJob[];
  retryJob: (jobId: string) => Promise<void>;
  trendTopics: TrendTopic[];
  addTrendTopic: (topic: TrendTopic) => void;
  workspaceMembers: WorkspaceMember[];
  inviteMember: (email: string, role: 'admin' | 'editor' | 'viewer') => void;
  removeMember: (memberId: string) => void;
  subscription: Subscription;
  userProfile: Profile;
  updateUserProfile: (profile: Partial<Profile>) => void;
  toasts: ToastMessage[];
  addToast: (type: ToastMessage['type'], title: string, message?: string) => void;
  dismissToast: (id: string) => void;
  activeNiche: string;
  setActiveNiche: (niche: string) => void;
  activeCountry: string;
  setActiveCountry: (country: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_PREFIX = 'trendpost_ai_';

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Safe load helper
  const loadLocal = <T,>(key: string, fallback: T): T => {
    if (typeof window === 'undefined') return fallback;
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX + key);
      return saved ? JSON.parse(saved) : fallback;
    } catch {
      return fallback;
    }
  };

  const saveLocal = (key: string, data: unknown) => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_PREFIX + key, JSON.stringify(data));
    } catch (e) {
      console.warn('Storage save failed:', e);
    }
  };

  const [workspace, setWorkspaceState] = useState<Workspace>(() =>
    loadLocal('workspace', initialWorkspace)
  );
  const [brandKit, setBrandKitState] = useState<BrandKit>(() =>
    loadLocal('brandKit', initialBrandKit)
  );
  const [socialAccounts, setSocialAccounts] = useState<SocialAccount[]>(() =>
    loadLocal('socialAccounts', initialSocialAccounts)
  );
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>(() =>
    loadLocal('mediaAssets', initialMediaAssets)
  );
  const [posts, setPosts] = useState<Post[]>(() =>
    loadLocal('posts', initialPosts)
  );
  const [publishingJobs, setPublishingJobs] = useState<PublishingJob[]>(() =>
    loadLocal('publishingJobs', initialPublishingJobs)
  );
  const [trendTopics, setTrendTopics] = useState<TrendTopic[]>(() =>
    loadLocal('trendTopics', initialTrendTopics)
  );
  const [workspaceMembers, setWorkspaceMembers] = useState<WorkspaceMember[]>(() =>
    loadLocal('members', initialWorkspaceMembers)
  );
  const [subscription] = useState<Subscription>(() =>
    loadLocal('subscription', initialSubscription)
  );

  const [userProfile, setUserProfileState] = useState<Profile>(() =>
    loadLocal('userProfile', {
      id: 'user-demo-01',
      email: 'alex.rivers@apexgrowth.ai',
      full_name: 'Alex Rivers',
      avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
      preferred_timezone: 'America/New_York',
      preferred_language: 'en',
      onboarding_completed: true,
      created_at: '2026-09-21T08:00:00.000Z',
      updated_at: '2026-10-21T08:00:00.000Z',
    })
  );

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [activeNiche, setActiveNiche] = useState<string>('All Niches');
  const [activeCountry, setActiveCountry] = useState<string>('US');

  // Persistence effects
  useEffect(() => { saveLocal('workspace', workspace); }, [workspace]);
  useEffect(() => { saveLocal('brandKit', brandKit); }, [brandKit]);
  useEffect(() => { saveLocal('socialAccounts', socialAccounts); }, [socialAccounts]);
  useEffect(() => { saveLocal('mediaAssets', mediaAssets); }, [mediaAssets]);
  useEffect(() => { saveLocal('posts', posts); }, [posts]);
  useEffect(() => { saveLocal('publishingJobs', publishingJobs); }, [publishingJobs]);
  useEffect(() => { saveLocal('trendTopics', trendTopics); }, [trendTopics]);
  useEffect(() => { saveLocal('members', workspaceMembers); }, [workspaceMembers]);
  useEffect(() => { saveLocal('userProfile', userProfile); }, [userProfile]);

  const addToast = (type: ToastMessage['type'], title: string, message?: string) => {
    const id = 'toast_' + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      dismissToast(id);
    }, 5000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const setWorkspace = (ws: Workspace) => {
    setWorkspaceState(ws);
    addToast('info', 'Workspace Updated', `Switched active workspace to ${ws.name}`);
  };

  const updateBrandKit = (kit: Partial<BrandKit>) => {
    setBrandKitState((prev) => {
      const updated = { ...prev, ...kit, updated_at: new Date().toISOString() };
      return updated;
    });
    addToast('success', 'Brand Kit Saved', 'Your brand guidelines and styling rules have been updated.');
  };

  const updateUserProfile = (profile: Partial<Profile>) => {
    setUserProfileState((prev) => ({
      ...prev,
      ...profile,
      updated_at: new Date().toISOString(),
    }));
    addToast('success', 'Profile Updated', 'Your profile details have been saved.');
  };

  const connectAccount = (platform: SocialPlatform, details: Partial<SocialAccount>) => {
    const newAccount: SocialAccount = {
      id: `acc-${platform}-${Date.now().toString().slice(-4)}`,
      workspace_id: workspace.id,
      platform,
      platform_account_id: details.platform_account_id || `auth_${Date.now()}`,
      account_name: details.account_name || `${platform.toUpperCase()} Account`,
      account_handle: details.account_handle || `@${platform}_user`,
      profile_picture_url:
        details.profile_picture_url ||
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
      account_type: details.account_type || 'creator',
      status: 'connected',
      permissions: details.permissions || ['publish_content', 'read_insights'],
      rate_limit_info: { calls_remaining: 100 },
      last_published_at: null,
      last_error_message: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setSocialAccounts((prev) => {
      const exists = prev.find(
        (a) => a.platform === platform && a.platform_account_id === newAccount.platform_account_id
      );
      if (exists) {
        return prev.map((a) => (a.id === exists.id ? { ...a, status: 'connected', last_error_message: null } : a));
      }
      return [newAccount, ...prev];
    });

    addToast('success', 'Account Connected', `Successfully linked ${newAccount.account_name} (${platform})`);
  };

  const disconnectAccount = (accountId: string) => {
    setSocialAccounts((prev) => prev.filter((a) => a.id !== accountId));
    addToast('info', 'Account Disconnected', 'The selected social media channel has been removed from this workspace.');
  };

  const reconnectAccount = (accountId: string) => {
    setSocialAccounts((prev) =>
      prev.map((a) =>
        a.id === accountId
          ? { ...a, status: 'connected', last_error_message: null, updated_at: new Date().toISOString() }
          : a
      )
    );
    addToast('success', 'Account Re-authenticated', 'OAuth access tokens refreshed successfully.');
  };

  const addMediaAsset = (
    assetData: Omit<MediaAsset, 'id' | 'workspace_id' | 'created_at' | 'updated_at' | 'usage_count'>
  ): MediaAsset => {
    const newAsset: MediaAsset = {
      ...assetData,
      id: `media-${Date.now()}`,
      workspace_id: workspace.id,
      usage_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setMediaAssets((prev) => [newAsset, ...prev]);
    addToast('success', 'Media Uploaded', `${newAsset.file_name} added to your library.`);
    return newAsset;
  };

  const deleteMediaAsset = (id: string) => {
    setMediaAssets((prev) => prev.filter((m) => m.id !== id));
    addToast('info', 'Asset Deleted', 'Media file was removed.');
  };

  const createPost = (postData: Partial<Post>): { post: Post; jobs: PublishingJob[] } => {
    const postId = `post-${Date.now()}`;
    const targetPlatforms = postData.target_platforms || ['twitter'];
    const isScheduled = Boolean(postData.scheduled_at);
    const postStatus = postData.status || (isScheduled ? 'scheduled' : 'publishing');

    const newPost: Post = {
      id: postId,
      workspace_id: workspace.id,
      author_id: userProfile.id,
      title: postData.title || null,
      content: postData.content || '',
      caption: postData.caption || postData.content || '',
      hashtags: postData.hashtags || [],
      media_ids: postData.media_ids || [],
      cover_image_url: postData.cover_image_url || null,
      status: postStatus,
      scheduled_at: postData.scheduled_at || null,
      published_at: postStatus === 'published' ? new Date().toISOString() : null,
      target_platforms: targetPlatforms,
      is_approved: true,
      approved_by: userProfile.id,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // Find accounts matching selected target platforms
    const targetAccounts = socialAccounts.filter((a) =>
      targetPlatforms.includes(a.platform)
    );

    const generatedJobs: PublishingJob[] = targetAccounts.map((acc, index) => {
      const jobId = `job-${Date.now()}-${index}`;
      const isFailedMock = acc.status === 'needs_reconnection';

      return {
        id: jobId,
        post_id: postId,
        workspace_id: workspace.id,
        social_account_id: acc.id,
        platform: acc.platform,
        status: isScheduled
          ? 'scheduled'
          : isFailedMock
          ? 'failed'
          : 'published',
        idempotency_key: `idem_${postId}_${acc.id}_${Date.now()}`,
        scheduled_for: postData.scheduled_at || null,
        started_at: isScheduled ? null : new Date().toISOString(),
        completed_at: isScheduled || isFailedMock ? null : new Date().toISOString(),
        provider_post_id: isScheduled || isFailedMock ? null : `pub_${acc.platform}_${Date.now()}`,
        provider_post_url:
          isScheduled || isFailedMock
            ? null
            : `https://${acc.platform === 'twitter' ? 'x.com' : acc.platform + '.com'}/p/mock_${Date.now()}`,
        error_message: isFailedMock
          ? 'Token expired. Re-authenticate account credentials before publishing.'
          : null,
        error_details: isFailedMock ? { code: 'TOKEN_EXPIRED' } : {},
        retry_count: 0,
        max_retries: 3,
        next_retry_at: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        account: acc,
        post: newPost,
      };
    });

    const hasFailures = generatedJobs.some((j) => j.status === 'failed');
    const allPublished = generatedJobs.every((j) => j.status === 'published');

    if (!isScheduled) {
      newPost.status = allPublished
        ? 'published'
        : hasFailures
        ? 'partially_published'
        : 'published';
      newPost.published_at = new Date().toISOString();
    }

    setPosts((prev) => [newPost, ...prev]);
    setPublishingJobs((prev) => [...generatedJobs, ...prev]);

    if (isScheduled) {
      addToast(
        'success',
        'Post Scheduled!',
        `Your post is scheduled across ${generatedJobs.length} account(s) for ${new Date(
          postData.scheduled_at!
        ).toLocaleDateString()}.`
      );
    } else {
      addToast(
        allPublished ? 'success' : 'warning',
        allPublished ? 'Post Published Everywhere!' : 'Post Partially Published',
        `Dispatched to ${generatedJobs.length} social account(s). Check the publishing queue for real-time delivery.`
      );
    }

    return { post: newPost, jobs: generatedJobs };
  };

  const updatePost = (id: string, postData: Partial<Post>) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...postData, updated_at: new Date().toISOString() } : p))
    );
    addToast('success', 'Post Updated', 'Changes saved successfully.');
  };

  const deletePost = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
    setPublishingJobs((prev) => prev.filter((j) => j.post_id !== id));
    addToast('info', 'Post Deleted', 'Post and associated publishing jobs were removed.');
  };

  const duplicatePost = (id: string): Post => {
    const existing = posts.find((p) => p.id === id);
    if (!existing) throw new Error('Post not found');
    const duplicate: Post = {
      ...existing,
      id: `post-${Date.now()}`,
      title: `${existing.title || 'Untitled'} (Copy)`,
      status: 'draft',
      scheduled_at: null,
      published_at: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setPosts((prev) => [duplicate, ...prev]);
    addToast('info', 'Post Duplicated', 'A duplicate draft was created.');
    return duplicate;
  };

  const retryJob = async (jobId: string) => {
    setPublishingJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, status: 'processing', error_message: null } : j))
    );
    addToast('info', 'Retrying Job', 'Publishing request dispatched to provider API...');

    // Simulate real network asynchronous publishing turnaround
    await new Promise((res) => setTimeout(res, 1400));

    setPublishingJobs((prev) =>
      prev.map((j) => {
        if (j.id === jobId) {
          return {
            ...j,
            status: 'published',
            provider_post_id: `retry_ok_${Date.now()}`,
            provider_post_url: `https://${j.platform === 'twitter' ? 'x.com' : j.platform + '.com'}/p/retried_${Date.now()}`,
            error_message: null,
            completed_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };
        }
        return j;
      })
    );
    addToast('success', 'Job Succeeded!', 'Post successfully published on retry.');
  };

  const addTrendTopic = (topic: TrendTopic) => {
    setTrendTopics((prev) => [topic, ...prev]);
  };

  const inviteMember = (email: string, role: 'admin' | 'editor' | 'viewer') => {
    const newMember: WorkspaceMember = {
      id: `wm-${Date.now()}`,
      workspace_id: workspace.id,
      user_id: `user-inv-${Date.now()}`,
      role,
      invited_email: email,
      joined_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
      profile: {
        id: `user-inv-${Date.now()}`,
        email,
        full_name: email.split('@')[0],
        avatar_url: null,
        preferred_timezone: 'UTC',
        preferred_language: 'en',
        onboarding_completed: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    };
    setWorkspaceMembers((prev) => [...prev, newMember]);
    addToast('success', 'Invitation Sent', `Sent workspace invitation to ${email} as ${role}.`);
  };

  const removeMember = (memberId: string) => {
    setWorkspaceMembers((prev) => prev.filter((m) => m.id !== memberId));
    addToast('info', 'Member Removed', 'Team member access revoked.');
  };

  return (
    <AppContext.Provider
      value={{
        workspace,
        setWorkspace,
        brandKit,
        updateBrandKit,
        socialAccounts,
        connectAccount,
        disconnectAccount,
        reconnectAccount,
        mediaAssets,
        addMediaAsset,
        deleteMediaAsset,
        posts,
        createPost,
        updatePost,
        deletePost,
        duplicatePost,
        publishingJobs,
        retryJob,
        trendTopics,
        addTrendTopic,
        workspaceMembers,
        inviteMember,
        removeMember,
        subscription,
        userProfile,
        updateUserProfile,
        toasts,
        addToast,
        dismissToast,
        activeNiche,
        setActiveNiche,
        activeCountry,
        setActiveCountry,
      }}
    >
      {children}
      {/* Toast Notification Container */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-2xl backdrop-blur-md transition-all animate-in slide-in-from-bottom-2 ${
              toast.type === 'success'
                ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-100'
                : toast.type === 'error'
                ? 'bg-rose-950/80 border-rose-500/40 text-rose-100'
                : toast.type === 'warning'
                ? 'bg-amber-950/80 border-amber-500/40 text-amber-100'
                : 'bg-violet-950/80 border-violet-500/40 text-violet-100'
            }`}
          >
            <div className="flex-1">
              <h4 className="text-sm font-semibold">{toast.title}</h4>
              {toast.message && <p className="text-xs opacity-85 mt-0.5">{toast.message}</p>}
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-white/60 hover:text-white text-xs px-1 py-0.5 rounded transition"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

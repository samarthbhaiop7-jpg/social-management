'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Upload,
  Image as ImageIcon,
  Film,
  Sparkles,
  Calendar,
  Send,
  Save,
  CheckCircle2,
  AlertCircle,
  Eye,
  Hash,
  Layers,
  X,
  Clock,
  Share2,
} from 'lucide-react';
import {
  InstagramIcon as Instagram,
  TwitterIcon as Twitter,
  LinkedInIcon as Linkedin,
  YouTubeIcon as Youtube,
} from '@/components/icons/PlatformIcons';
import { useApp } from '@/context/AppContext';
import { SocialPlatform } from '@/types';

export default function ContentComposerPage() {
  const router = useRouter();
  const { socialAccounts, brandKit, mediaAssets, createPost, addMediaAsset, addToast } = useApp();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [hashtags, setHashtags] = useState<string[]>(brandKit.default_hashtags || ['#TrendPost', '#Growth']);
  const [hashtagInput, setHashtagInput] = useState('');
  const [selectedAccountIds, setSelectedAccountIds] = useState<string[]>(
    socialAccounts.filter((a) => a.status === 'connected').map((a) => a.id)
  );

  // Platform specific caption overrides
  const [customCaptions, setCustomCaptions] = useState<Record<string, string>>({});
  const [activeCustomTab, setActiveCustomTab] = useState<string>('default');

  // Media
  const [selectedMediaUrl, setSelectedMediaUrl] = useState<string>(
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1080&auto=format&fit=crop&q=80'
  );
  const [coverImageUrl, setCoverImageUrl] = useState<string>('');
  const [isUploading, setIsUploading] = useState(false);

  // Scheduling
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduledDate, setScheduledDate] = useState('2026-10-22T14:00');

  // Preview tab
  const [previewPlatform, setPreviewPlatform] = useState<SocialPlatform>('instagram');

  // Summary modal
  const [showSummaryModal, setShowSummaryModal] = useState(false);

  // Platform character limits
  const charLimits: Record<SocialPlatform, number> = {
    twitter: 280,
    instagram: 2200,
    linkedin: 3000,
    tiktok: 2200,
    youtube: 5000,
    facebook: 63206,
    pinterest: 500,
  };

  const selectedAccounts = socialAccounts.filter((a) => selectedAccountIds.includes(a.id));
  const selectedPlatforms = Array.from(new Set(selectedAccounts.map((a) => a.platform)));

  // Character counter check
  const activeCaption =
    activeCustomTab === 'default' ? content : customCaptions[activeCustomTab] || content;

  const currentLimit = activeCustomTab !== 'default' ? charLimits[activeCustomTab as SocialPlatform] : 2200;
  const isOverLimit = activeCaption.length > (currentLimit || 2200);

  const toggleAccountSelection = (id: string) => {
    setSelectedAccountIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectAllAccounts = () => {
    setSelectedAccountIds(socialAccounts.map((a) => a.id));
  };

  const deselectAllAccounts = () => {
    setSelectedAccountIds([]);
  };

  const handleAddHashtag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const tag = hashtagInput.trim().replace(/^#/, '');
      if (tag && !hashtags.includes(`#${tag}`)) {
        setHashtags([...hashtags, `#${tag}`]);
        setHashtagInput('');
      }
    }
  };

  const handleRemoveHashtag = (tagToRemove: string) => {
    setHashtags(hashtags.filter((t) => t !== tagToRemove));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    // Simulate real upload processing
    setTimeout(() => {
      const isVideo = file.type.startsWith('video');
      const fakeUrl = isVideo
        ? 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
        : URL.createObjectURL(file);

      addMediaAsset({
        uploader_id: 'user-demo-01',
        file_name: file.name,
        file_path: `/uploads/${file.name}`,
        file_url: fakeUrl,
        thumbnail_url: fakeUrl,
        media_type: file.type || 'image/jpeg',
        file_size_bytes: file.size,
        folder_name: 'Composer Uploads',
        tags: ['Composer'],
      });

      setSelectedMediaUrl(fakeUrl);
      setIsUploading(false);
      addToast('success', 'File Uploaded', `${file.name} ready for publishing.`);
    }, 800);
  };

  const handleExecutePublishing = () => {
    if (selectedAccountIds.length === 0) {
      addToast('warning', 'No Accounts Selected', 'Select at least one social media account to publish.');
      return;
    }

    if (!content.trim()) {
      addToast('warning', 'Empty Caption', 'Please enter a caption for your post.');
      return;
    }

    const fullCaption = `${content}\n\n${hashtags.join(' ')}`;

    createPost({
      title: title || 'Untitled Omnichannel Post',
      content: content,
      caption: fullCaption,
      hashtags: hashtags,
      target_platforms: selectedPlatforms,
      scheduled_at: isScheduled ? new Date(scheduledDate).toISOString() : null,
      cover_image_url: coverImageUrl || selectedMediaUrl,
    });

    setShowSummaryModal(false);
    router.push('/dashboard/queue');
  };

  const handleSaveDraft = () => {
    createPost({
      title: title || 'Draft Post',
      content: content,
      caption: `${content}\n\n${hashtags.join(' ')}`,
      hashtags: hashtags,
      target_platforms: selectedPlatforms,
      status: 'draft',
      scheduled_at: null,
    });
    addToast('info', 'Draft Saved', 'Post saved to drafts.');
    router.push('/dashboard');
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Universal Content Composer</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Create once, optimize per channel, and publish to multiple connected accounts simultaneously.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSaveDraft}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold transition flex items-center gap-1.5"
          >
            <Save className="h-3.5 w-3.5" /> Save Draft
          </button>
          <button
            onClick={() => setShowSummaryModal(true)}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30 transition flex items-center gap-1.5"
          >
            {isScheduled ? <Calendar className="h-3.5 w-3.5" /> : <Send className="h-3.5 w-3.5" />}
            {isScheduled ? 'Schedule Everywhere' : 'Publish Everywhere'}
          </button>
        </div>
      </div>

      {/* Main Grid: Composer on Left (7 cols), Live Preview on Right (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Composer Form */}
        <div className="lg:col-span-7 space-y-6">
          {/* Account Multi-Selector */}
          <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">Target Social Accounts</h3>
                <p className="text-xs text-slate-400">
                  Selected: {selectedAccountIds.length} of {socialAccounts.length}
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={selectAllAccounts}
                  className="text-violet-400 hover:text-violet-300 font-semibold"
                >
                  Select All
                </button>
                <span className="text-slate-600">•</span>
                <button
                  type="button"
                  onClick={deselectAllAccounts}
                  className="text-slate-400 hover:text-slate-200"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-48 overflow-y-auto pr-1">
              {socialAccounts.map((acc) => {
                const isSelected = selectedAccountIds.includes(acc.id);
                return (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => toggleAccountSelection(acc.id)}
                    className={`p-2.5 rounded-xl border text-left transition flex items-center gap-2.5 ${
                      isSelected
                        ? 'bg-violet-600/20 border-violet-500 text-white'
                        : 'bg-[#090D16] border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <img
                      src={
                        acc.profile_picture_url ||
                        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80'
                      }
                      alt={acc.account_name}
                      className="w-7 h-7 rounded-full object-cover border border-slate-700 shrink-0"
                    />
                    <div className="truncate flex-1">
                      <div className="text-xs font-semibold truncate text-white">{acc.account_name}</div>
                      <div className="text-[10px] text-slate-400 capitalize truncate">
                        {acc.platform} • {acc.account_handle}
                      </div>
                    </div>
                    <div
                      className={`w-4 h-4 rounded flex items-center justify-center border text-[10px] shrink-0 ${
                        isSelected
                          ? 'bg-violet-600 border-violet-500 text-white'
                          : 'border-slate-700 bg-slate-900'
                      }`}
                    >
                      {isSelected && '✓'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title & Caption Editor */}
          <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Post Title <span className="text-slate-500 font-normal">(Used for YouTube, Pinterest, LinkedIn)</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. The 2026 AI Agent Architecture Breakdown"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-violet-500"
              />
            </div>

            {/* Platform Caption Override Tabs */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300">
                  Caption & Message Body
                </label>
                <div className="flex items-center gap-1 bg-[#090D16] p-1 rounded-lg border border-slate-800 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setActiveCustomTab('default')}
                    className={`px-2 py-0.5 rounded font-medium transition ${
                      activeCustomTab === 'default'
                        ? 'bg-violet-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Universal
                  </button>
                  {selectedPlatforms.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setActiveCustomTab(p)}
                      className={`px-2 py-0.5 rounded capitalize font-medium transition ${
                        activeCustomTab === p
                          ? 'bg-violet-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                rows={5}
                value={
                  activeCustomTab === 'default'
                    ? content
                    : customCaptions[activeCustomTab] !== undefined
                    ? customCaptions[activeCustomTab]
                    : content
                }
                onChange={(e) => {
                  const val = e.target.value;
                  if (activeCustomTab === 'default') {
                    setContent(val);
                  } else {
                    setCustomCaptions({ ...customCaptions, [activeCustomTab]: val });
                  }
                }}
                placeholder="Write your primary hook, story, or description here..."
                className="w-full p-3.5 rounded-xl bg-[#090D16] border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-violet-500 resize-none font-sans leading-relaxed"
              />

              <div className="flex items-center justify-between mt-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className={`font-mono ${isOverLimit ? 'text-rose-400 font-bold' : 'text-slate-400'}`}>
                    {activeCaption.length} / {currentLimit} chars
                  </span>
                  {activeCustomTab !== 'default' && (
                    <span className="text-[10px] text-violet-400 bg-violet-950/60 px-2 py-0.5 rounded border border-violet-800/40">
                      Overriding for {activeCustomTab}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const sampleHook =
                      'Autonomous agents are changing how solo creators operate in 2026. Here is the step-by-step breakdown on how we produce once and distribute to 100+ accounts seamlessly. 🚀';
                    setContent(sampleHook);
                    addToast('info', 'AI Prompt Template Injected', 'Sample hook added to composer.');
                  }}
                  className="text-xs text-violet-400 hover:text-violet-300 font-semibold flex items-center gap-1"
                >
                  <Sparkles className="h-3 w-3" /> Auto-Enhance Hook
                </button>
              </div>
            </div>

            {/* Hashtags Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Hashtags <span className="text-slate-500 font-normal">(Press Enter or Comma to add)</span>
              </label>
              <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-[#090D16] border border-slate-800">
                {hashtags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-600/20 text-violet-300 border border-violet-500/30 text-xs font-mono"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveHashtag(tag)}
                      className="text-violet-400 hover:text-white"
                    >
                      ×
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  value={hashtagInput}
                  onChange={(e) => setHashtagInput(e.target.value)}
                  onKeyDown={handleAddHashtag}
                  placeholder="+ Add hashtag..."
                  className="bg-transparent border-none text-xs text-slate-200 focus:outline-none p-1 shrink-0 w-28"
                />
              </div>
            </div>
          </div>

          {/* Media Asset & Thumbnail Picker */}
          <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">Media Creative & Cover</h3>
                <p className="text-xs text-slate-400">Attach high-resolution videos (MP4, MOV) or images (JPG, PNG)</p>
              </div>
              <label className="px-3.5 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold cursor-pointer transition flex items-center gap-1.5">
                <Upload className="h-3 w-3" /> Upload File
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Media thumbnail grid */}
            <div className="grid grid-cols-4 gap-3">
              {mediaAssets.slice(0, 4).map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() => setSelectedMediaUrl(asset.file_url)}
                  className={`relative aspect-square rounded-xl overflow-hidden border-2 transition ${
                    selectedMediaUrl === asset.file_url
                      ? 'border-violet-500 ring-2 ring-violet-500/30'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <img
                    src={asset.thumbnail_url || asset.file_url}
                    alt={asset.file_name}
                    className="w-full h-full object-cover"
                  />
                  {selectedMediaUrl === asset.file_url && (
                    <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-violet-600 text-white text-[10px] font-bold flex items-center justify-center">
                      ✓
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Scheduling Configuration */}
          <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-violet-400" />
                <h3 className="text-sm font-bold text-white">Publishing Timeline</h3>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setIsScheduled(false)}
                  className={`px-3 py-1 rounded-lg font-semibold transition ${
                    !isScheduled
                      ? 'bg-violet-600 text-white'
                      : 'bg-[#090D16] text-slate-400 hover:text-white'
                  }`}
                >
                  Publish Immediately
                </button>
                <button
                  type="button"
                  onClick={() => setIsScheduled(true)}
                  className={`px-3 py-1 rounded-lg font-semibold transition ${
                    isScheduled
                      ? 'bg-violet-600 text-white'
                      : 'bg-[#090D16] text-slate-400 hover:text-white'
                  }`}
                >
                  Schedule for Later
                </button>
              </div>
            </div>

            {isScheduled && (
              <div className="pt-2 animate-in fade-in">
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Target Date and Time (Your Timezone)
                </label>
                <input
                  type="datetime-local"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Real-Time Platform Previews */}
        <div className="lg:col-span-5 sticky top-20 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Eye className="h-4 w-4 text-violet-400" /> Platform Preview
            </h3>
            {/* Preview switcher */}
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
              <button
                type="button"
                onClick={() => setPreviewPlatform('instagram')}
                className={`p-1.5 rounded transition ${
                  previewPlatform === 'instagram' ? 'bg-violet-600 text-white' : 'text-slate-400'
                }`}
                title="Instagram Preview"
              >
                <Instagram className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewPlatform('twitter')}
                className={`p-1.5 rounded transition ${
                  previewPlatform === 'twitter' ? 'bg-violet-600 text-white' : 'text-slate-400'
                }`}
                title="X / Twitter Preview"
              >
                <Twitter className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewPlatform('linkedin')}
                className={`p-1.5 rounded transition ${
                  previewPlatform === 'linkedin' ? 'bg-violet-600 text-white' : 'text-slate-400'
                }`}
                title="LinkedIn Preview"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewPlatform('youtube')}
                className={`p-1.5 rounded transition ${
                  previewPlatform === 'youtube' ? 'bg-violet-600 text-white' : 'text-slate-400'
                }`}
                title="YouTube Preview"
              >
                <Youtube className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* PREVIEW 1: Instagram Phone Mockup */}
          {previewPlatform === 'instagram' && (
            <div className="rounded-2xl bg-[#0B0F17] border border-slate-800 overflow-hidden shadow-2xl">
              <div className="p-3 border-b border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 p-0.5">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
                      alt="Avatar"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">apexgrowth.ai</div>
                    <div className="text-[10px] text-slate-400">Original audio</div>
                  </div>
                </div>
                <span className="text-slate-400 text-sm">•••</span>
              </div>

              {selectedMediaUrl && (
                <div className="aspect-square w-full bg-black">
                  <img
                    src={selectedMediaUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-200">
                  <div className="flex items-center gap-3 text-base">
                    <span>❤️</span>
                    <span>💬</span>
                    <span>↗️</span>
                  </div>
                  <span>🔖</span>
                </div>
                <div className="font-semibold text-white">1,429 likes</div>
                <div className="text-slate-200 leading-relaxed">
                  <span className="font-bold text-white mr-1.5">apexgrowth.ai</span>
                  {activeCaption || 'Your post caption will appear here in real time...'}
                </div>
                {hashtags.length > 0 && (
                  <div className="text-blue-400 font-mono text-[11px]">{hashtags.join(' ')}</div>
                )}
              </div>
            </div>
          )}

          {/* PREVIEW 2: X / Twitter Card */}
          {previewPlatform === 'twitter' && (
            <div className="rounded-2xl bg-[#0B0F17] border border-slate-800 p-4 shadow-2xl space-y-3">
              <div className="flex items-start gap-3">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80"
                  alt="Avatar"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-white">Apex Trends AI</span>
                    <span className="text-blue-400 text-[10px]">☑</span>
                    <span className="text-slate-500">@ApexTrendsAI · just now</span>
                  </div>
                  <div className="mt-2 text-slate-200 leading-relaxed whitespace-pre-line">
                    {activeCaption || 'Your X tweet text will appear here...'}
                  </div>
                  {hashtags.length > 0 && (
                    <div className="mt-2 text-blue-400 font-mono">{hashtags.join(' ')}</div>
                  )}

                  {selectedMediaUrl && (
                    <div className="mt-3 rounded-xl overflow-hidden border border-slate-800 aspect-video">
                      <img
                        src={selectedMediaUrl}
                        alt="X media"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between text-slate-500 text-xs mt-3 pt-2 border-t border-slate-800/80">
                    <span>💬 12</span>
                    <span>🔁 48</span>
                    <span>❤️ 294</span>
                    <span>📊 8.2K</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PREVIEW 3: LinkedIn Card */}
          {previewPlatform === 'linkedin' && (
            <div className="rounded-2xl bg-[#0B0F17] border border-slate-800 p-4 shadow-2xl space-y-3">
              <div className="flex items-start gap-3">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80"
                  alt="LinkedIn"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1 text-xs">
                  <div className="font-bold text-white">Apex Media Innovations</div>
                  <div className="text-[10px] text-slate-400">24,510 followers • Promoted</div>
                </div>
              </div>

              {title && <h4 className="text-xs font-bold text-white">{title}</h4>}

              <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                {activeCaption || 'Your professional LinkedIn announcement...'}
              </div>

              {hashtags.length > 0 && (
                <div className="text-blue-400 font-mono text-[11px]">{hashtags.join(' ')}</div>
              )}

              {selectedMediaUrl && (
                <div className="rounded-xl overflow-hidden border border-slate-800 aspect-video">
                  <img
                    src={selectedMediaUrl}
                    alt="Media"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="border-t border-slate-800 pt-2 flex items-center justify-between text-xs text-slate-400">
                <span>👍 Like</span>
                <span>💬 Comment</span>
                <span>↗️ Repost</span>
                <span>📤 Send</span>
              </div>
            </div>
          )}

          {/* PREVIEW 4: YouTube Card */}
          {previewPlatform === 'youtube' && (
            <div className="rounded-2xl bg-[#0B0F17] border border-slate-800 p-4 shadow-2xl space-y-3">
              {selectedMediaUrl && (
                <div className="rounded-xl overflow-hidden border border-slate-800 aspect-video relative">
                  <img
                    src={selectedMediaUrl}
                    alt="YouTube Video"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded font-mono">
                    0:59
                  </span>
                </div>
              )}
              <div>
                <h4 className="text-xs font-bold text-white">
                  {title || 'The 2026 AI Agent Revolution'}
                </h4>
                <div className="text-[11px] text-slate-400 mt-1">
                  Apex Studio Official • 112K subscribers
                </div>
                <p className="text-[11px] text-slate-300 mt-2 line-clamp-3">
                  {activeCaption || 'Video description text and timestamps...'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SUMMARY MODAL BEFORE DISPATCH */}
      {showSummaryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
          <div className="max-w-lg w-full bg-[#0F1629] border border-slate-700 rounded-2xl p-6 shadow-2xl relative space-y-5">
            <button
              onClick={() => setShowSummaryModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-xs px-2 py-1 rounded"
            >
              ✕
            </button>

            <div>
              <h3 className="text-lg font-bold text-white">Pre-Submission Publishing Summary</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Review your dispatch configuration before publishing jobs are queued.
              </p>
            </div>

            <div className="space-y-3 text-xs bg-[#090D16] p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">Target Accounts:</span>
                <span className="font-semibold text-white">{selectedAccounts.length} accounts</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Target Platforms:</span>
                <span className="font-semibold text-violet-400 capitalize">
                  {selectedPlatforms.join(', ')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Execution Mode:</span>
                <span className="font-semibold text-emerald-400">
                  {isScheduled ? `Scheduled for ${new Date(scheduledDate).toLocaleString()}` : 'Immediate Asynchronous Dispatch'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Media Attached:</span>
                <span className="font-semibold text-white">
                  {selectedMediaUrl ? '1 Creative Attached ✓' : 'Text Only Post'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowSummaryModal(false)}
                className="px-4 py-2 text-xs text-slate-400 hover:text-white"
              >
                Cancel & Edit
              </button>
              <button
                type="button"
                onClick={handleExecutePublishing}
                className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs shadow-lg shadow-violet-600/30 transition flex items-center gap-1.5"
              >
                <CheckCircle2 className="h-4 w-4" />
                Confirm & Dispatch to Queue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

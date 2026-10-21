'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Wand2,
  Sparkles,
  Film,
  Layers,
  MessageSquare,
  Copy,
  Check,
  ArrowRight,
  RefreshCw,
  Video,
  Mic,
  Palette,
  ExternalLink,
  Sliders,
  Globe2,
  Clock,
  Send,
  Eye,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SocialPlatform } from '@/types';

function StudioContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { brandKit, addToast, createPost } = useApp();

  const [topic, setTopic] = useState(searchParams.get('topic') || 'Autonomous AI Agents in Business Operations');
  const [platform, setPlatform] = useState<SocialPlatform>('instagram');
  const [format, setFormat] = useState(searchParams.get('format') || 'short_video_script');
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [tone, setTone] = useState('Bold & Authoritative');
  const [duration, setDuration] = useState('60s');
  const [cta, setCta] = useState(brandKit.call_to_action || 'Follow @ApexTrendsAI for daily insights');
  const [useBrandVoice, setUseBrandVoice] = useState(true);

  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeOutputTab, setActiveOutputTab] = useState<'script' | 'caption' | 'slides' | 'cover'>('script');

  // Generated content state
  const [generatedOutput, setGeneratedOutput] = useState<any>(null);

  useEffect(() => {
    // If incoming query param had a topic, generate initially or populate
    const initialTopic = searchParams.get('topic');
    if (initialTopic) {
      setTopic(initialTopic);
    }
  }, [searchParams]);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      addToast('warning', 'Missing Topic', 'Please enter a topic or trend to generate content.');
      return;
    }

    setGenerating(true);

    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          platform,
          format,
          language,
          tone,
          duration,
          cta,
          brandVoice: useBrandVoice ? brandKit.brand_voice : '',
        }),
      });

      const data = await res.json();
      if (data.success) {
        setGeneratedOutput(data.data);
        addToast('success', 'AI Generation Complete', `Generated ${format.replace(/_/g, ' ')} for ${platform}.`);
        if (format === 'carousel') {
          setActiveOutputTab('slides');
        } else if (format === 'caption_hashtags') {
          setActiveOutputTab('caption');
        } else {
          setActiveOutputTab('script');
        }
      } else {
        throw new Error(data.error);
      }
    } catch (err: unknown) {
      addToast('error', 'Generation Error', 'Failed to generate content. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    addToast('success', 'Copied to Clipboard', 'Text copied successfully.');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendToComposer = () => {
    if (!generatedOutput) return;

    // Direct user to composer with generated payload
    const captionText = `${generatedOutput.caption || generatedOutput.hook || ''}\n\n${(
      generatedOutput.hashtags || []
    ).join(' ')}`;

    // Create a draft post with this content
    createPost({
      title: generatedOutput.title || `AI Generated: ${topic}`,
      content: generatedOutput.caption || generatedOutput.hook || '',
      caption: captionText,
      hashtags: generatedOutput.hashtags || [],
      target_platforms: [platform],
      status: 'draft',
    });

    addToast('success', 'Exported to Composer', 'A draft post has been created with your AI content.');
    router.push('/dashboard/composer');
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-2">
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            <span>Multimodal LLM & Prompt Synthesis Studio</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">AI Content Studio</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Transform trending topics into high-converting video scripts, platform captions, and visual concepts.
          </p>
        </div>

        {/* Video & Voice Provider Badges */}
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-1.5">
            <Video className="h-3.5 w-3.5 text-violet-400" />
            <span>AI Video Provider:</span>
            <span className="text-amber-400 font-semibold">Setup Required</span>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-1.5">
            <Mic className="h-3.5 w-3.5 text-blue-400" />
            <span>TTS:</span>
            <span className="text-amber-400 font-semibold">Setup Required</span>
          </div>
        </div>
      </div>

      {/* Main Studio Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Input Configuration Form (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Sliders className="h-4 w-4 text-violet-400" /> Generation Inputs
            </h2>
            <span className="text-[11px] text-slate-500 font-mono">English + Hindi</span>
          </div>

          {/* Topic Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Topic or Trend Headline
            </label>
            <textarea
              rows={2}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Autonomous AI Agents in Business Operations..."
              className="w-full p-3 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500 resize-none leading-relaxed"
            />
          </div>

          {/* Content Format & Language */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Content Format</label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
              >
                <option value="short_video_script">Short-Video Script</option>
                <option value="carousel">Carousel Concept</option>
                <option value="caption_hashtags">Captions & Hashtags</option>
                <option value="visual_post">Visual Post & Hook</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'en' | 'hi')}
                className="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
              >
                <option value="en">English (Global)</option>
                <option value="hi">Hindi (हिंदी)</option>
              </select>
            </div>
          </div>

          {/* Target Platform & Video Duration */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Target Platform</label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as SocialPlatform)}
                className="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500 capitalize"
              >
                <option value="instagram">Instagram Reels</option>
                <option value="tiktok">TikTok Video</option>
                <option value="youtube">YouTube Shorts</option>
                <option value="twitter">X / Twitter</option>
                <option value="linkedin">LinkedIn</option>
                <option value="pinterest">Pinterest</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Duration</label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
              >
                <option value="30s">30 Seconds</option>
                <option value="60s">60 Seconds</option>
                <option value="90s">90 Seconds</option>
              </select>
            </div>
          </div>

          {/* Tone of Voice */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Tone of Voice</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            >
              <option value="Bold & Authoritative">Bold & Authoritative</option>
              <option value="Inspirational & Visionary">Inspirational & Visionary</option>
              <option value="Educational & Step-by-Step">Educational & Step-by-Step</option>
              <option value="Provocative & Contrarian">Provocative & Contrarian</option>
              <option value="Casual & Conversational">Casual & Conversational</option>
            </select>
          </div>

          {/* Call to Action */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Call to Action (CTA)</label>
            <input
              type="text"
              value={cta}
              onChange={(e) => setCta(e.target.value)}
              placeholder="e.g. Follow for daily insights and updates!"
              className="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            />
          </div>

          {/* Brand Voice Injection Toggle */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setUseBrandVoice(!useBrandVoice)}
              className={`w-full p-3 rounded-xl border text-left text-xs transition flex items-center justify-between ${
                useBrandVoice
                  ? 'bg-violet-600/15 border-violet-500/40 text-violet-200'
                  : 'bg-[#090D16] border-slate-800 text-slate-400'
              }`}
            >
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4 text-violet-400 shrink-0" />
                <div>
                  <div className="font-semibold text-white">Inject Brand Kit Persona</div>
                  <div className="text-[10px] text-slate-400 line-clamp-1">{brandKit.brand_voice}</div>
                </div>
              </div>
              <div
                className={`w-4 h-4 rounded flex items-center justify-center border text-[10px] ${
                  useBrandVoice ? 'bg-violet-600 text-white' : 'border-slate-700'
                }`}
              >
                {useBrandVoice && '✓'}
              </div>
            </button>
          </div>

          {/* Generate Button */}
          <button
            type="button"
            disabled={generating}
            onClick={handleGenerate}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-violet-600/30 transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {generating ? (
              <span className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 animate-spin" />
                Synthesizing Content with AI...
              </span>
            ) : (
              <>
                <Wand2 className="h-4 w-4" />
                Generate Content Asset
              </>
            )}
          </button>
        </div>

        {/* Right Column: Output & Scene Breakdown (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0F1629] border border-slate-800 p-6 flex flex-col justify-between min-h-[560px]">
          {generatedOutput ? (
            <div className="space-y-4">
              {/* Output Header Tabs & Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-1.5 bg-[#090D16] p-1 rounded-xl border border-slate-800 text-xs">
                  {generatedOutput.scenes && (
                    <button
                      onClick={() => setActiveOutputTab('script')}
                      className={`px-3 py-1 rounded-lg font-semibold transition ${
                        activeOutputTab === 'script'
                          ? 'bg-violet-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Script Breakdown
                    </button>
                  )}
                  {generatedOutput.slides && (
                    <button
                      onClick={() => setActiveOutputTab('slides')}
                      className={`px-3 py-1 rounded-lg font-semibold transition ${
                        activeOutputTab === 'slides'
                          ? 'bg-violet-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Slide Concept
                    </button>
                  )}
                  <button
                    onClick={() => setActiveOutputTab('caption')}
                    className={`px-3 py-1 rounded-lg font-semibold transition ${
                      activeOutputTab === 'caption'
                        ? 'bg-violet-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Caption & Tags
                  </button>
                  <button
                    onClick={() => setActiveOutputTab('cover')}
                    className={`px-3 py-1 rounded-lg font-semibold transition ${
                      activeOutputTab === 'cover'
                        ? 'bg-violet-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Cover / Hook
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      handleCopy(
                        activeOutputTab === 'script'
                          ? JSON.stringify(generatedOutput.scenes, null, 2)
                          : generatedOutput.caption || generatedOutput.hook
                      )
                    }
                    className="p-2 rounded-lg bg-[#090D16] hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs flex items-center gap-1 transition"
                    title="Copy Text"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    onClick={handleSendToComposer}
                    className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs shadow-md shadow-violet-600/30 transition flex items-center gap-1.5"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send to Composer
                  </button>
                </div>
              </div>

              {/* TAB 1: Script Scene Breakdown */}
              {activeOutputTab === 'script' && generatedOutput.scenes && (
                <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
                  {/* Hook Banner */}
                  <div className="p-4 rounded-xl bg-violet-950/30 border border-violet-500/30">
                    <span className="text-[10px] uppercase font-bold text-violet-400 tracking-wider">
                      Opening Hook (0:00 - 0:03)
                    </span>
                    <p className="text-sm font-semibold text-white mt-1 leading-relaxed">
                      &quot;{generatedOutput.hook}&quot;
                    </p>
                  </div>

                  {/* Scenes list */}
                  {generatedOutput.scenes.map((scene: any) => (
                    <div
                      key={scene.scene_number}
                      className="p-4 rounded-xl bg-[#090D16] border border-slate-800 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-violet-400">Scene {scene.scene_number}</span>
                        <span className="font-mono text-slate-400 text-[11px] bg-slate-900 px-2 py-0.5 rounded">
                          {scene.timestamp}
                        </span>
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed font-sans">
                        <span className="font-semibold text-slate-400">Speaker:</span> {scene.speaker_line}
                      </p>
                      <div className="text-[11px] text-slate-400 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800/80">
                        <span className="font-semibold text-slate-300">Visual Cue / B-Roll:</span> {scene.visual_cue}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 2: Caption & Hashtags */}
              {activeOutputTab === 'caption' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                      Platform Caption
                    </label>
                    <textarea
                      rows={8}
                      value={generatedOutput.caption || ''}
                      onChange={(e) =>
                        setGeneratedOutput({ ...generatedOutput, caption: e.target.value })
                      }
                      className="w-full p-4 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500 resize-none font-sans leading-relaxed"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                      Hashtag Cluster
                    </label>
                    <div className="flex flex-wrap gap-1.5 p-3 rounded-xl bg-[#090D16] border border-slate-800">
                      {(generatedOutput.hashtags || []).map((t: string) => (
                        <span
                          key={t}
                          className="text-xs font-mono px-2 py-0.5 rounded bg-violet-600/20 text-violet-300 border border-violet-500/30"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: Carousel Slides */}
              {activeOutputTab === 'slides' && generatedOutput.slides && (
                <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
                  {generatedOutput.slides.map((s: any) => (
                    <div
                      key={s.slide}
                      className="p-4 rounded-xl bg-[#090D16] border border-slate-800 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-violet-400">Slide {s.slide}: {s.title}</span>
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed font-sans">{s.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 4: Cover & B-Roll */}
              {activeOutputTab === 'cover' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-[#090D16] border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-violet-400">
                      Thumbnail Cover Text Overlay
                    </span>
                    <div className="text-xl font-extrabold text-white mt-2 font-mono whitespace-pre-line">
                      {generatedOutput.cover_text || generatedOutput.title}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#090D16] border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-violet-400">
                      Suggested B-Roll & Visual Assets
                    </span>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      {generatedOutput.suggested_broll || 'Cinematic footage, screen recordings, dynamic graphs.'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-24 my-auto">
              <div className="w-14 h-14 rounded-2xl bg-violet-600/20 text-violet-400 flex items-center justify-center mx-auto mb-4 border border-violet-500/30">
                <Wand2 className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-white">AI Content Canvas Ready</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto leading-relaxed">
                Configure your topic, niche, platform, and language on the left, then click &quot;Generate Content Asset&quot; to produce structured hooks, scene scripts, and captions.
              </p>
            </div>
          )}

          {/* Bottom Provider Notification Info */}
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
            <span>Powered by TrendPost AI Multimodal Engine</span>
            <span>Language: {language === 'en' ? 'English' : 'Hindi (हिंदी)'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AIContentStudioPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <div className="w-4 h-4 border-2 border-violet-500/20 border-t-violet-500 rounded-full animate-spin" />
          Loading AI Studio...
        </div>
      }
    >
      <StudioContent />
    </Suspense>
  );
}

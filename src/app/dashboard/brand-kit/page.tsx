'use client';

import React, { useState } from 'react';
import {
  Palette,
  Sparkles,
  Save,
  CheckCircle2,
  Upload,
  Plus,
  Trash2,
  Type,
  Target,
  MessageSquare,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function BrandKitPage() {
  const { brandKit, updateBrandKit, addToast } = useApp();

  const [brandName, setBrandName] = useState(brandKit.brand_name || '');
  const [brandVoice, setBrandVoice] = useState(brandKit.brand_voice || '');
  const [targetAudience, setTargetAudience] = useState(brandKit.target_audience || '');
  const [primaryFont, setPrimaryFont] = useState(brandKit.primary_font || 'Geist Sans');
  const [cta, setCta] = useState(brandKit.call_to_action || '');
  const [contentGuidelines, setContentGuidelines] = useState(brandKit.content_guidelines || '');
  const [colorPalette, setColorPalette] = useState<string[]>(
    brandKit.color_palette || ['#8B5CF6', '#3B82F6', '#06B6D4', '#0B0F17', '#F8FAFC']
  );
  const [defaultHashtags, setDefaultHashtags] = useState<string[]>(
    brandKit.default_hashtags || ['#TrendPost', '#GrowthMarketing']
  );
  const [newTag, setNewTag] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateBrandKit({
      brand_name: brandName,
      brand_voice: brandVoice,
      target_audience: targetAudience,
      primary_font: primaryFont,
      call_to_action: cta,
      content_guidelines: contentGuidelines,
      color_palette: colorPalette,
      default_hashtags: defaultHashtags,
    });
  };

  const handleAddHashtag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const clean = newTag.trim().replace(/^#/, '');
      if (clean && !defaultHashtags.includes(`#${clean}`)) {
        setDefaultHashtags([...defaultHashtags, `#${clean}`]);
        setNewTag('');
      }
    }
  };

  const handleRemoveTag = (tag: string) => {
    setDefaultHashtags(defaultHashtags.filter((t) => t !== tag));
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-2">
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            <span>AI Automated Style Injection Active</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Brand Kit & Voice Identity</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Configure your brand voice, default call-to-actions, and design palette for automatic AI content calibration.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs shadow-md shadow-violet-600/30 transition flex items-center gap-2"
        >
          <Save className="h-4 w-4" /> Save Brand Kit
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Identity & Logo Card */}
        <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Palette className="h-4 w-4 text-violet-400" /> Workspace & Brand Identity
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Official Brand Name</label>
              <input
                type="text"
                required
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="e.g. Apex Growth Labs"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Primary Typography Font</label>
              <select
                value={primaryFont}
                onChange={(e) => setPrimaryFont(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
              >
                <option value="Geist Sans">Geist Sans (Modern Tech)</option>
                <option value="Inter">Inter (Clean International)</option>
                <option value="Montserrat">Montserrat (Bold Commercial)</option>
                <option value="Cinzel">Cinzel (Luxury & Editorial)</option>
              </select>
            </div>
          </div>

          {/* Color Palette */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Color Palette Tokens</label>
            <div className="flex flex-wrap items-center gap-3">
              {colorPalette.map((col, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 p-2 rounded-xl bg-[#090D16] border border-slate-800"
                >
                  <div className="w-6 h-6 rounded-lg border border-white/20" style={{ backgroundColor: col }} />
                  <span className="text-xs font-mono text-slate-300 uppercase">{col}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Brand Voice & AI Calibration */}
        <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-violet-400" /> AI Brand Voice Persona
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Brand Voice Prompt Injection
            </label>
            <textarea
              rows={3}
              value={brandVoice}
              onChange={(e) => setBrandVoice(e.target.value)}
              placeholder="Describe your brand voice: e.g. Bold, insightful, data-driven, and actionable. We empower innovators with cutting-edge workflows."
              className="w-full p-3.5 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500 resize-none font-sans leading-relaxed"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              This prompt directive is automatically injected into the AI Content Studio for all script and caption synthesis.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Target Audience Persona</label>
            <textarea
              rows={2}
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g. Founders, creators, and digital marketers scaling brand influence..."
              className="w-full p-3 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500 resize-none font-sans"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Standard Call to Action (CTA)
            </label>
            <input
              type="text"
              value={cta}
              onChange={(e) => setCta(e.target.value)}
              placeholder="e.g. Save this post, drop your thoughts below, and follow @ApexTrendsAI for daily edge!"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            />
          </div>
        </div>

        {/* Default Hashtags & Guidelines */}
        <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Target className="h-4 w-4 text-violet-400" /> Default Hashtags & Guidelines
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Default Hashtags (Appended to Composer drafts)
            </label>
            <div className="flex flex-wrap items-center gap-1.5 p-2.5 rounded-xl bg-[#090D16] border border-slate-800">
              {defaultHashtags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-600/20 text-violet-300 border border-violet-500/30 text-xs font-mono"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="text-violet-400 hover:text-white"
                  >
                    ×
                  </button>
                </span>
              ))}
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyDown={handleAddHashtag}
                placeholder="+ Add tag..."
                className="bg-transparent border-none text-xs text-slate-200 focus:outline-none p-1 shrink-0 w-28"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Content Guidelines & Compliance
            </label>
            <textarea
              rows={3}
              value={contentGuidelines}
              onChange={(e) => setContentGuidelines(e.target.value)}
              placeholder="e.g. Prioritize punchy hooks, real statistics, bullet points, and strong visual contrast. Avoid clickbait without delivery."
              className="w-full p-3 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500 resize-none font-sans"
            />
          </div>
        </div>
      </form>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  TrendingUp,
  Search,
  Globe2,
  Sparkles,
  ArrowRight,
  Bookmark,
  Share2,
  Layers,
  Film,
  MessageSquare,
  Flame,
  Clock,
  ExternalLink,
  ChevronRight,
  Check,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { TrendTopic } from '@/types';

export default function TrendDiscoveryPage() {
  const router = useRouter();
  const { trendTopics, addToast, activeNiche, setActiveNiche, activeCountry, setActiveCountry } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<TrendTopic | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  const niches = [
    'All Niches',
    'Technology',
    'Business',
    'Entertainment',
    'Fitness',
    'Real estate',
    'Marketing',
    'Finance',
    'Gaming',
    'Fashion',
    'Travel',
    'Food',
    'Education',
  ];

  const countries = [
    { code: 'US', name: 'United States' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'IN', name: 'India' },
    { code: 'CA', name: 'Canada' },
    { code: 'AU', name: 'Australia' },
    { code: 'GLOBAL', name: 'Worldwide (Global)' },
  ];

  const filteredTrends = trendTopics.filter((t) => {
    const matchesNiche =
      activeNiche === 'All Niches' ||
      t.niche.toLowerCase().includes(activeNiche.toLowerCase());
    const matchesSearch =
      t.topic_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.related_queries.some((q) => q.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesNiche && matchesSearch;
  });

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        addToast('info', 'Removed Favorite', 'Topic removed from saved list.');
        return prev.filter((item) => item !== id);
      } else {
        addToast('success', 'Saved to Favorites', 'Topic saved for quick content creation.');
        return [...prev, id];
      }
    });
  };

  const handleCreateWithFormat = (topic: TrendTopic, format: string) => {
    router.push(
      `/dashboard/studio?topic=${encodeURIComponent(topic.topic_name)}&format=${format}&niche=${encodeURIComponent(
        topic.niche
      )}`
    );
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-2">
            <TrendingUp className="h-3.5 w-3.5 text-violet-400" />
            <span>Google Trends Data Engine • Real-Time Momentum</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">AI Trend Discovery</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Detect breakout queries and viral topics across 12+ niches before they hit saturation.
          </p>
        </div>

        {/* Country Selector */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#0F1629] border border-slate-800 px-3 py-1.5 rounded-xl text-xs">
            <Globe2 className="h-4 w-4 text-violet-400 shrink-0" />
            <select
              value={activeCountry}
              onChange={(e) => setActiveCountry(e.target.value)}
              className="bg-transparent text-white font-semibold focus:outline-none"
            >
              {countries.map((c) => (
                <option key={c.code} value={c.code} className="bg-[#0F1629] text-white">
                  {c.name} ({c.code})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search keyword or related term..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-violet-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full pb-1 sm:pb-0 scrollbar-none">
            {niches.map((niche) => (
              <button
                key={niche}
                onClick={() => setActiveNiche(niche)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  activeNiche === niche
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                    : 'bg-[#090D16] text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {niche}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Trends Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTrends.map((topic) => {
          const isFav = favorites.includes(topic.id);
          return (
            <div
              key={topic.id}
              className="rounded-2xl bg-[#0F1629] border border-slate-800 p-6 flex flex-col justify-between hover:border-violet-500/40 transition group relative shadow-lg"
            >
              <div>
                {/* Top Badge & Action */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase flex items-center gap-1 ${
                        topic.trend_direction === 'breakout'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      <Flame className="h-3 w-3" />
                      {topic.trend_direction} +{topic.growth_percentage}%
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 bg-[#090D16] px-2 py-0.5 rounded border border-slate-800">
                      {topic.niche}
                    </span>
                  </div>

                  <button
                    onClick={(e) => toggleFavorite(topic.id, e)}
                    className={`p-1.5 rounded-lg border transition ${
                      isFav
                        ? 'bg-violet-600/20 border-violet-500 text-violet-400'
                        : 'border-slate-800 text-slate-500 hover:text-slate-300'
                    }`}
                    title={isFav ? 'Favorited' : 'Save to Favorites'}
                  >
                    <Bookmark className="h-3.5 w-3.5" fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {/* Topic Title */}
                <h3 className="text-base font-bold text-white group-hover:text-violet-300 transition leading-snug">
                  {topic.topic_name}
                </h3>

                <div className="mt-3 flex items-center gap-3 text-xs text-slate-400 font-mono">
                  <span>Approx Vol: {topic.search_volume_approx}</span>
                  <span>•</span>
                  <span>Region: {topic.country_code}</span>
                </div>

                {/* Suggested Angle */}
                <div className="mt-4 p-3 rounded-xl bg-[#090D16] border border-slate-800/80">
                  <div className="text-[10px] uppercase font-bold text-violet-400 tracking-wider">
                    Suggested Angle
                  </div>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                    &quot;{topic.content_angles[0]}&quot;
                  </p>
                </div>

                {/* Related Keywords */}
                <div className="mt-4">
                  <div className="text-[10px] text-slate-500 uppercase font-semibold mb-1.5">
                    Related Search Queries
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {topic.related_queries.map((q) => (
                      <span
                        key={q}
                        className="text-[10px] font-mono bg-slate-900 border border-slate-800/80 text-slate-400 px-2 py-0.5 rounded"
                      >
                        {q}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-slate-800 flex flex-col gap-2">
                <button
                  onClick={() => handleCreateWithFormat(topic, 'short_video_script')}
                  className="w-full py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs shadow-md shadow-violet-600/30 transition flex items-center justify-center gap-1.5"
                >
                  <Film className="h-3.5 w-3.5" />
                  Generate Short-Video Script
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleCreateWithFormat(topic, 'carousel')}
                    className="py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-[11px] font-semibold transition flex items-center justify-center gap-1"
                  >
                    <Layers className="h-3 w-3 text-blue-400" />
                    Carousel Concept
                  </button>
                  <button
                    onClick={() => handleCreateWithFormat(topic, 'caption_hashtags')}
                    className="py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-[11px] font-semibold transition flex items-center justify-center gap-1"
                  >
                    <MessageSquare className="h-3 w-3 text-emerald-400" />
                    Captions & Tags
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredTrends.length === 0 && (
        <div className="text-center py-16 border border-dashed border-slate-800 rounded-2xl">
          <TrendingUp className="h-10 w-10 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-white">No trends found</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Try adjusting your search query or selecting &quot;All Niches&quot; to see trending search momentum.
          </p>
        </div>
      )}

      {/* Freshness Attribution Banner */}
      <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 text-slate-500" />
          Data updated via Google Trends RSS & Velocity Indexer • Strictly unauthorized endpoints never scraped.
        </span>
        <span className="text-[11px] text-slate-500 font-mono">
          Last sync: 10 mins ago (Live Feed)
        </span>
      </div>
    </div>
  );
}

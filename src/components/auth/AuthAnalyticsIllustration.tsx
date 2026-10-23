'use client';

import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, Sparkles, Activity } from 'lucide-react';

interface ChartBarData {
  day: string;
  totalHeight: number; // percentage (0 - 100)
  darkRatio: number; // percentage of the bar that is dark green
  metric: string;
}

const BARS_DATA: ChartBarData[] = [
  { day: 'Mon', totalHeight: 66, darkRatio: 60, metric: '21.4K' },
  { day: 'Tue', totalHeight: 82, darkRatio: 62, metric: '27.8K' },
  { day: 'Wed', totalHeight: 56, darkRatio: 58, metric: '18.9K' },
  { day: 'Thu', totalHeight: 94, darkRatio: 60, metric: '31.5K' },
  { day: 'Fri', totalHeight: 74, darkRatio: 64, metric: '25.2K' },
  { day: 'Sat', totalHeight: 88, darkRatio: 60, metric: '29.7K' },
  { day: 'Sun', totalHeight: 100, darkRatio: 62, metric: '33.5K' },
];

export default function AuthAnalyticsIllustration() {
  const [chartAnimated, setChartAnimated] = useState(false);
  const [displayCount, setDisplayCount] = useState('0');
  const countStarted = useRef(false);

  // Counter 0 -> 33,500 animation
  useEffect(() => {
    if (countStarted.current) return;
    countStarted.current = true;

    // Check prefers-reduced-motion
    const isReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isReduced) {
      setDisplayCount((33500).toLocaleString('en-US'));
      setChartAnimated(true);
      return;
    }

    // Trigger bar chart growth shortly after mount
    const barTimer = setTimeout(() => {
      setChartAnimated(true);
    }, 120);

    // Number counting loop
    const duration = 2000; // ~2 seconds
    const startTimestamp = performance.now();
    let animId: number;

    const step = (now: number) => {
      const elapsed = now - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out: starts rapidly and gently decelerates near 33,500
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.round(easeOut * 33500);

      setDisplayCount(currentVal.toLocaleString('en-US'));

      if (progress < 1) {
        animId = requestAnimationFrame(step);
      } else {
        setDisplayCount((33500).toLocaleString('en-US'));
      }
    };

    animId = requestAnimationFrame(step);

    return () => {
      clearTimeout(barTimer);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="w-full h-full min-h-screen bg-[#EDF8F1] flex flex-col justify-center items-center p-6 sm:p-10 lg:p-12 xl:p-16 relative overflow-hidden select-none">
      {/* Subtle ambient decorative background circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#D8F3E0]/70 via-[#E3F6EB]/50 to-transparent blur-2xl pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#B8F0C8]/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#B8F0C8]/25 blur-3xl pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center">
        {/* Top Feature Pill */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D0E5D7] shadow-xs mb-4">
          <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider bg-[#B8F0C8] text-[#183D32]">
            NEW
          </span>
          <span className="text-xs font-semibold text-[#183D32]">Analytics & Insights 2.0</span>
        </div>

        {/* Headline & Subtitle */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-[#183D32] tracking-tight text-center leading-[1.15]">
          Introducing Insights
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#183D32]/75 text-center max-w-md font-normal leading-relaxed">
          Analytics that show you your next move
        </p>

        {/* Visual Analytics Canvas with Floating Elements */}
        <div className="w-full mt-8 sm:mt-10 relative">
          {/* Main Floating Card (0 -> 33,500 views & Bar Chart) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D9EBDD] shadow-xl shadow-[#183D32]/5 relative z-10">
            {/* Metric Header */}
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold tracking-wider uppercase text-[#183D32]/60">
                  TOTAL CONTENT VIEWS
                </p>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-4xl sm:text-5xl font-extrabold text-[#183D32] tracking-tight tabular-nums font-sans">
                    {displayCount}
                  </span>
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#B8F0C8]/70 border border-[#9DE0B3]/60 text-[#183D32] text-xs font-bold">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>+18.6%</span>
                  </div>
                </div>
              </div>

              <div className="h-10 w-10 rounded-2xl bg-[#EDF8F1] border border-[#D0E5D7] flex items-center justify-center text-[#183D32]">
                <Activity className="w-5 h-5 text-[#183D32]" />
              </div>
            </div>

            {/* Sub-label note */}
            <p className="text-[11px] text-[#183D32]/50 mt-1">
              Real-time multi-platform audience engagement momentum
            </p>

            {/* 7-Bar Animated Analytics Chart */}
            <div className="mt-8 pt-4">
              {/* Background grid lines */}
              <div className="relative h-44 sm:h-52 w-full flex items-end justify-between px-2 sm:px-4">
                {/* Horizontal reference lines */}
                <div className="absolute inset-x-0 top-0 border-b border-dashed border-[#E3EFE7] pointer-events-none" />
                <div className="absolute inset-x-0 top-1/2 border-b border-dashed border-[#E3EFE7] pointer-events-none" />

                {/* 7 Vertical Bars */}
                {BARS_DATA.map((bar, idx) => {
                  return (
                    <div
                      key={bar.day}
                      className="flex-1 flex flex-col items-center h-full justify-end px-1 sm:px-2 group relative"
                    >
                      {/* Interactive Hover Tooltip */}
                      <div className="absolute -top-7 opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none z-20">
                        <span className="text-[10px] font-bold bg-[#183D32] text-white px-2 py-0.5 rounded shadow-sm whitespace-nowrap">
                          {bar.metric}
                        </span>
                      </div>

                      {/* Bar Pillar Growing Upwards from Baseline */}
                      <div
                        className="w-full max-w-[32px] sm:max-w-[40px] flex flex-col justify-end overflow-hidden rounded-t-xl transition-all will-change-[height]"
                        style={{
                          height: chartAnimated ? `${bar.totalHeight}%` : '0%',
                          transitionProperty: 'height',
                          transitionDuration: '1600ms',
                          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                          transitionDelay: `${idx * 85}ms`,
                        }}
                      >
                        {/* Upper Section: Pale Mint-Green (#B8F0C8) */}
                        <div
                          className="w-full bg-[#B8F0C8] rounded-t-xl transition-colors group-hover:bg-[#a7eab9]"
                          style={{
                            height: `${100 - bar.darkRatio}%`,
                          }}
                        />

                        {/* Lower Section: Dark Forest-Green (#183D32) */}
                        <div
                          className="w-full bg-[#183D32] transition-colors group-hover:bg-[#122e26]"
                          style={{
                            height: `${bar.darkRatio}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Fixed Solid Chart Baseline */}
              <div className="w-full border-b-2 border-[#D0E5D7] mt-1" />

              {/* Day Labels Under Baseline */}
              <div className="flex items-center justify-between px-2 sm:px-4 mt-2.5">
                {BARS_DATA.map((bar) => (
                  <div key={bar.day} className="flex-1 text-center">
                    <span className="text-xs font-semibold text-[#183D32]/60">
                      {bar.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating Card A: Audience Growth (Top Right) */}
          <div
            className="absolute -top-6 -right-2 sm:-right-5 z-20 bg-white rounded-2xl p-3.5 sm:p-4 border border-[#D9EBDD] shadow-lg shadow-[#183D32]/8 flex items-center gap-3 transition-all duration-700 ease-out"
            style={{
              opacity: chartAnimated ? 1 : 0,
              transform: chartAnimated ? 'translate3d(0, 0, 0)' : 'translate3d(0, 16px, 0)',
              transitionDelay: '400ms',
            }}
          >
            <div className="h-9 w-9 rounded-xl bg-[#B8F0C8] flex items-center justify-center text-[#183D32] shrink-0">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#183D32]/55">
                Audience growth
              </p>
              <p className="text-sm sm:text-base font-extrabold text-[#183D32] leading-tight">
                +18.6%
              </p>
            </div>
          </div>

          {/* Floating Card B: Content Reach (Bottom Left) */}
          <div
            className="absolute -bottom-5 -left-2 sm:-left-5 z-20 bg-white rounded-2xl p-3.5 sm:p-4 border border-[#D9EBDD] shadow-lg shadow-[#183D32]/8 flex items-center gap-3 transition-all duration-700 ease-out"
            style={{
              opacity: chartAnimated ? 1 : 0,
              transform: chartAnimated ? 'translate3d(0, 0, 0)' : 'translate3d(0, 16px, 0)',
              transitionDelay: '650ms',
            }}
          >
            <div className="h-9 w-9 rounded-xl bg-[#183D32] flex items-center justify-center text-white shrink-0">
              <Sparkles className="w-4 h-4 text-[#B8F0C8]" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#183D32]/55">
                Content reach
              </p>
              <div className="flex items-center gap-2">
                <p className="text-sm sm:text-base font-extrabold text-[#183D32] leading-tight">
                  12.8K
                </p>
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* Demo Metric Caption */}
        <p className="mt-8 text-[11px] text-[#183D32]/45 text-center font-medium">
          Illustrative demo analytics • Built-in multi-channel intelligence
        </p>
      </div>
    </div>
  );
}

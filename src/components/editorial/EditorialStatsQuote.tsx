'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { STATS_METRICS } from './data';

export function EditorialStatsQuote() {
  return (
    <section className="bg-[#151111] text-[#F8F3F0] w-full py-20 px-4 md:px-8 border-t border-black/30">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Top Split Quote & Project Index */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Mini Index */}
          <div className="lg:col-span-3 space-y-4 border-b lg:border-b-0 lg:border-r border-white/10 pb-8 lg:pb-0 lg:pr-8">
            <p className="font-mono text-white/40 text-xs uppercase tracking-widest">[ Studio Notes ]</p>
            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center text-white/90">
                <span>■ 01 PETAL</span>
                <span className="text-white/40">CAMPAIGNS</span>
              </div>
              <div className="flex justify-between items-center text-white/60">
                <span>■ 02 MONTE PIETRA</span>
                <span className="text-white/40">CAMPAIGNS</span>
              </div>
              <div className="flex justify-between items-center text-white/60">
                <span>■ 03 BOW FORM</span>
                <span className="text-white/40">CAMPAIGNS</span>
              </div>
              <div className="flex justify-between items-center text-white/60">
                <span>■ 04 DEEP CUT</span>
                <span className="text-white/40">ART DIRECTION</span>
              </div>
            </div>
          </div>

          {/* Right Massive Quote & Attribution */}
          <div className="lg:col-span-9 space-y-8">
            <blockquote className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-[1.15] text-white">
              &ldquo;A single consistent aesthetic sets the tone. Visual rhythm, cadence and character give the feed its lasting magnetic pull.&rdquo;
            </blockquote>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/20 bg-black">
                  <Image
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                    alt="Creative Direction"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">TrendPost AI</p>
                  <p className="text-[11px] font-mono text-white/50">Creative direction & autonomy</p>
                </div>
              </div>

              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#C8102E] hover:text-white transition-colors"
              >
                <span>Read the case</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/10 pt-12">
          {STATS_METRICS.map((stat, idx) => (
            <div key={stat.id} className="space-y-3">
              <span className="text-4xl md:text-5xl font-black tracking-tighter text-white block">
                {stat.metric}
              </span>
              <p className="text-xs text-white/60 leading-relaxed font-sans">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PRIMARY_CASE_STUDY } from './data';

export function EditorialCaseStudies() {
  return (
    <section id="case-studies" className="px-4 md:px-8 max-w-7xl mx-auto w-full py-16 border-t border-black/15">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-black/60 block mb-2">
            [ 02 ] Selected work
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-[#151111]">
            Case studies
          </h2>
          <p className="font-mono text-xs text-black/50 mt-1">© 2026</p>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 bg-[#151111] hover:bg-black text-[#F8F3F0] px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8102E]" />
          <span>All ten projects</span>
        </Link>
      </div>

      {/* Main Large Showcase Card */}
      <div className="group relative rounded-3xl overflow-hidden bg-black border border-black/30 shadow-2xl min-h-[460px] md:min-h-[580px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source
            src="/Glass_ribbons_curving_over_clouds_1080p_20261026223544.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

        {/* Scanline Texture Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

        {/* Floating Bottom-Left Pill Card */}
        <div className="absolute bottom-6 left-6 right-6 md:right-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#151111]/90 backdrop-blur-md text-[#F8F3F0] p-4 sm:px-6 sm:py-3 rounded-2xl border border-white/10 max-w-xl">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#C8102E]" />
            <span className="font-mono text-xs text-white/50">[{PRIMARY_CASE_STUDY.number}]</span>
            <span className="font-bold text-sm tracking-wide">{PRIMARY_CASE_STUDY.title}</span>
            <span className="font-mono text-[10px] bg-white/10 px-2 py-0.5 rounded text-white/70">
              {PRIMARY_CASE_STUDY.discipline}
            </span>
            <span className="font-mono text-xs text-white/40 hidden sm:inline">[{PRIMARY_CASE_STUDY.year}]</span>
          </div>

          <Link
            href="/dashboard"
            className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#C8102E] hover:text-white transition-colors"
          >
            <span>Read Study</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

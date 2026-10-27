'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function EditorialHero() {
  return (
    <section className="px-4 md:px-8 max-w-7xl mx-auto w-full pt-8 pb-16">
      {/* 4-Column Metadata Top Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-black/70 border-b border-black/10 pb-3 mb-6">
        <div>[ Social Architecture ]</div>
        <div>Independent AI</div>
        <div className="hidden md:block">Global Cloud CDN</div>
        <div className="text-right">[ 04 ] Disciplines</div>
      </div>

      {/* Main Hero Header & Disciplines Badge */}
      <div className="relative pb-8">
        <div className="flex flex-col">
          <h1 className="text-[14vw] md:text-[11vw] font-black tracking-tighter leading-none text-[#151111] select-none">
            TRENDPOST
          </h1>
          <h2 className="text-[14vw] md:text-[11vw] font-black tracking-tighter leading-none text-[#151111]/90 select-none -mt-[2vw]">
            AI STUDIO
          </h2>
        </div>

        {/* Floating Disciplines Card (Desktop) */}
        <div className="hidden lg:block absolute top-4 right-0 w-64 bg-[#151111] text-[#F8F3F0] rounded-2xl p-5 shadow-2xl border border-black/20 text-xs">
          <p className="font-mono text-white/50 uppercase tracking-wider mb-3 text-[10px]">[ Disciplines ]</p>
          <div className="space-y-2.5 font-medium">
            <div className="flex justify-between items-center hover:text-[#C8102E] transition-colors cursor-pointer">
              <span>Multi-Platform Sync</span>
              <span className="font-mono text-white/40">[05]</span>
            </div>
            <div className="flex justify-between items-center hover:text-[#C8102E] transition-colors cursor-pointer">
              <span>Visual AI Direction</span>
              <span className="font-mono text-white/40">[03]</span>
            </div>
            <div className="flex justify-between items-center hover:text-[#C8102E] transition-colors cursor-pointer">
              <span>Smart Scheduling</span>
              <span className="font-mono text-white/40">[01]</span>
            </div>
            <div className="flex justify-between items-center hover:text-[#C8102E] transition-colors cursor-pointer">
              <span>Meta OAuth Security</span>
              <span className="font-mono text-white/40">[01]</span>
            </div>
          </div>
        </div>
      </div>

      {/* Split Feature Hero Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-[#151111] text-[#F8F3F0] border border-black/30 shadow-2xl mt-4">
        {/* Left Side: Uploaded Hero Video */}
        <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[500px] w-full overflow-hidden bg-black flex items-center justify-center">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover object-center"
          >
            <source
              src="/Social_media_icons_moving_tunnel_1080p_20261026200115.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Right Side: Studio Definition & Action */}
        <div className="lg:col-span-5 p-6 md:p-10 flex flex-col justify-between">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-1 text-white">
              Studio of one
            </h3>
            <p className="text-white/60 text-sm mb-8 font-normal">
              Autopilot, light and social image
            </p>

            <div className="space-y-5 text-xs border-t border-white/10 pt-6">
              <div>
                <p className="font-mono text-white/40 uppercase tracking-widest text-[10px] mb-1">[ On the desk ]</p>
                <p className="text-white/90 font-medium text-sm">Multi-channel dispatch and visual generation</p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="font-mono text-white/40 uppercase tracking-widest text-[10px] mb-1">[ Method ]</p>
                <p className="text-white/90 font-medium text-sm">Aesthetic rhythm, queueing and Meta Graph</p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="font-mono text-white/40 uppercase tracking-widest text-[10px] mb-1">[ Security ]</p>
                <p className="text-white/90 font-medium text-sm">AES-256 encrypted OAuth token rotation</p>
              </div>
            </div>
          </div>

          <div className="pt-8 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-white/70">
              <span className="w-2 h-2 rounded-full bg-[#C8102E] animate-ping" />
              <span>Replies within two minutes</span>
            </div>

            <Link
              href="/auth/signup"
              className="flex items-center justify-center gap-2 w-full bg-[#C8102E] hover:bg-[#A3081E] text-white font-semibold text-xs uppercase tracking-wider py-3.5 px-6 rounded-2xl shadow-lg transition-all active:scale-98"
            >
              <span>Connect Instagram</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

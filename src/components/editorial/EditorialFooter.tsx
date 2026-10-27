'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function EditorialFooter() {
  const [time, setTime] = useState<string>('12:00 UTC');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer id="studio" className="bg-[#151111] text-[#F8F3F0] w-full pt-20 pb-12 px-4 md:px-8 border-t border-black/40">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Massive Contact & CTA */}
        <div className="space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-[#C8102E]">[ Contact ]</p>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <a
              href="mailto:contact@trendpost.ai"
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight hover:text-[#C8102E] transition-colors"
            >
              contact@trendpost.ai
            </a>
            <Link
              href="/auth/signup"
              className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#A3081E] text-white font-semibold text-xs uppercase tracking-wider py-3.5 px-7 rounded-2xl shadow-xl transition-all active:scale-95"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>Launch Studio</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 4-Column Directory Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-12 text-xs">
          {/* Col 1: Studio */}
          <div className="space-y-3">
            <p className="font-mono text-white/40 uppercase tracking-widest">[ Studio ]</p>
            <p className="text-white/80 leading-relaxed">
              Global Cloud Network<br />
              Autonomous Engine 24/7
            </p>
            <div className="pt-2 flex items-center gap-2 font-mono text-white/90">
              <span className="w-2 h-2 rounded-full bg-[#C8102E] animate-ping" />
              <span>{time} in the studio</span>
            </div>
          </div>

          {/* Col 2: Index */}
          <div className="space-y-3 font-mono">
            <p className="text-white/40 uppercase tracking-widest">[ Index ]</p>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-[#C8102E] transition-colors">Home</Link></li>
              <li><Link href="#case-studies" className="hover:text-[#C8102E] transition-colors">Work</Link></li>
              <li><Link href="#disciplines" className="hover:text-[#C8102E] transition-colors">Disciplines</Link></li>
              <li><Link href="/privacy" className="hover:text-[#C8102E] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/auth/login" className="hover:text-[#C8102E] transition-colors">Sign In</Link></li>
            </ul>
          </div>

          {/* Col 3: Disciplines */}
          <div className="space-y-3 font-mono">
            <p className="text-white/40 uppercase tracking-widest">[ Capabilities ]</p>
            <ul className="space-y-2 text-white/70">
              <li>Multi-Platform Sync [05]</li>
              <li>Visual AI Direction [03]</li>
              <li>Smart Scheduling [01]</li>
              <li>Meta OAuth Security [01]</li>
            </ul>
          </div>

          {/* Col 4: Elsewhere */}
          <div className="space-y-3 font-mono">
            <p className="text-white/40 uppercase tracking-widest">[ Elsewhere ]</p>
            <ul className="space-y-2">
              <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#C8102E] transition-colors">Instagram</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#C8102E] transition-colors">X / Twitter</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#C8102E] transition-colors">LinkedIn</a></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[#C8102E] transition-colors">GitHub</a></li>
            </ul>
          </div>
        </div>

        {/* Huge Watermark */}
        <div className="pt-8 select-none overflow-hidden">
          <p className="text-[13vw] font-black tracking-tighter text-white/[0.04] leading-none whitespace-nowrap">
            TRENDPOST AI
          </p>
        </div>

        {/* Bottom Sub-Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] font-mono text-white/40">
          <span>© 2026 TRENDPOST AI. ALL RIGHTS RESERVED</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">PRIVACY</Link>
            <Link href="/terms" className="hover:text-white transition-colors">TERMS</Link>
            <span className="hidden sm:inline">SET IN GEIST, GEIST MONO</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

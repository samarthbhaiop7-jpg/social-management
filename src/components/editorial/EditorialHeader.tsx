'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { NAV_ITEMS } from './data';

export function EditorialHeader() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-4 z-50 px-4 md:px-8 max-w-7xl mx-auto w-full flex items-center justify-between gap-3 text-sm">
        {/* Left Pill: Brand & Menu Toggle */}
        <div className="flex items-center bg-[#151111]/90 backdrop-blur-md text-[#F8F3F0] rounded-full px-4 py-2 border border-black/20 shadow-lg">
          <Link href="/" className="font-semibold tracking-tight hover:opacity-80 transition-opacity">
            TrendPost AI
          </Link>
          <span className="text-white/40 mx-2">/</span>
          <span className="text-white/60 hidden sm:inline text-xs font-mono">Studio</span>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="ml-3 pl-3 border-l border-white/20 flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            <span className="font-medium text-xs tracking-wider uppercase">Menu</span>
          </button>
        </div>

        {/* Right Pill: Status & CTA */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 bg-[#151111]/90 backdrop-blur-md text-[#F8F3F0] rounded-full px-4 py-2 border border-black/20 text-xs font-mono shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#C8102E] animate-pulse" />
            <span>2 slots open in Q4</span>
          </div>

          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 bg-[#C8102E] hover:bg-[#A3081E] text-white font-medium text-xs uppercase tracking-wider px-4 py-2.5 rounded-full shadow-lg transition-all active:scale-95"
          >
            <span>Launch Studio</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Fullscreen Editorial Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#151111]/95 backdrop-blur-xl flex flex-col justify-between p-6 md:p-12 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex justify-between items-center max-w-7xl mx-auto w-full border-b border-white/10 pb-6">
            <div className="flex items-center gap-2 font-mono text-xs text-white/60">
              <span className="w-2 h-2 rounded-full bg-[#C8102E]" />
              <span>NAVIGATION DIRECTORY [07]</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 py-12">
            <div className="space-y-4">
              <p className="text-xs font-mono uppercase tracking-widest text-[#C8102E]">[ Index ]</p>
              <nav className="flex flex-col space-y-3">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-2xl md:text-4xl font-bold tracking-tight text-white/90 hover:text-[#C8102E] hover:translate-x-2 transition-all duration-200"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-12">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-[#C8102E] mb-2">[ Studio Access ]</p>
                <p className="text-white/70 text-sm leading-relaxed max-w-md">
                  Autonomous AI publishing, visual direction, and official Meta OAuth integration for forward-thinking creators and brands.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 mt-8">
                <Link
                  href="/auth/signup"
                  onClick={() => setIsOpen(false)}
                  className="bg-[#C8102E] text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#A3081E] transition-colors"
                >
                  Create Account
                </Link>
                <Link
                  href="/auth/login"
                  onClick={() => setIsOpen(false)}
                  className="border border-white/20 text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-white/10 transition-colors"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full border-t border-white/10 pt-4 flex flex-col sm:flex-row justify-between text-xs font-mono text-white/40">
            <span>© 2026 TRENDPOST AI</span>
            <span>SET IN GEIST, GEIST MONO</span>
          </div>
        </div>
      )}
    </>
  );
}

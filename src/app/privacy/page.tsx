import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, Shield, Clock, Lock, Trash2, ArrowUpRight } from 'lucide-react';
import { PrivacySections } from '@/components/privacy/PrivacySections';
import { DataDeletionGuide } from '@/components/privacy/DataDeletionGuide';

export const metadata: Metadata = {
  title: 'Privacy Policy & Data Deletion — TrendPost AI',
  description:
    'Transparent information on how TrendPost AI collects, stores, uses, encrypts, and deletes your data and social media OAuth access tokens. Compliant with Meta Platform Terms.',
};

function TrendPostLogo({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="32" height="32" rx="9" fill="#183D32" />
      <circle cx="16" cy="16" r="3.2" fill="#B8F0C8" />
      <circle cx="8" cy="11" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
      <circle cx="24" cy="11" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
      <circle cx="8" cy="21" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
      <circle cx="24" cy="21" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
      <path
        d="M9.8 12.2L13.8 14.8M22.2 12.2L18.2 14.8M9.8 19.8L13.8 17.2M22.2 19.8L18.2 17.2"
        stroke="#B8F0C8"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function PrivacyPolicyPage() {
  const quickLinks = [
    { href: '#collection', label: '1. Information We Collect' },
    { href: '#tokens-security', label: '2. OAuth Tokens & Encryption' },
    { href: '#usage', label: '3. How We Use Data' },
    { href: '#third-party', label: '4. Third-Party API Terms' },
    { href: '#storage-protection', label: '5. Storage & Safeguards' },
    { href: '#retention-rights', label: '6. Retention & Rights' },
    { href: '#deletion-guide', label: '7. Data Deletion Instructions' },
    { href: '#contact', label: '8. Contact & Privacy Office' },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#183D32] selection:bg-[#B8F0C8] selection:text-[#183D32] font-sans antialiased">
      {/* 1. HEADER */}
      <header className="sticky top-0 z-50 bg-[#FAFAF7]/95 backdrop-blur-md border-b border-[#E4EAE6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <TrendPostLogo className="w-7 h-7 group-hover:scale-105 transition-transform" />
            <span className="text-lg font-bold tracking-tight text-[#183D32]">
              TrendPost<span className="text-[#366A58] font-normal"> AI</span>
            </span>
          </Link>

          <div className="flex items-center gap-3 text-xs">
            <Link
              href="/"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4EAE6] bg-white text-[#183D32]/80 hover:text-[#183D32] hover:border-[#183D32]/30 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </Link>
            <Link
              href="/auth/login"
              className="px-3.5 py-1.5 rounded-lg bg-[#183D32] hover:bg-[#235345] text-white font-medium transition shadow-xs"
            >
              Log in
            </Link>
          </div>
        </div>
      </header>

      {/* 2. HERO / TITLE */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="mb-10 pb-8 border-b border-[#E4EAE6]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D9E8DF] text-[#183D32] text-xs font-semibold mb-4 border border-[#2E7D5B]/20">
            <Shield className="w-3.5 h-3.5 text-[#2E7D5B]" />
            Official Privacy Policy &amp; Security Standards
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#183D32] tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-[#183D32]/75 max-w-2xl leading-relaxed">
            Your privacy and social media account security are our highest priority. This policy outlines how TrendPost AI collects, encrypts, uses, and purges your data.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-[#183D32]/60">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Effective Date: October 2026
            </span>
            <span className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" /> AES-256 Encrypted OAuth Tokens
            </span>
            <span className="flex items-center gap-1.5">
              <Trash2 className="w-3.5 h-3.5" /> Instant Account Disconnection
            </span>
          </div>
        </div>

        {/* 3. CONTENT LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Quick-jump Table of Contents (Desktop sidebar) */}
          <aside className="lg:col-span-4 hidden lg:block">
            <div className="sticky top-24 p-5 rounded-xl border border-[#E4EAE6] bg-white">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#183D32]/60 mb-3">
                Table of Contents
              </h3>
              <nav className="space-y-1.5 text-xs">
                {quickLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="block px-2.5 py-1.5 rounded-lg text-[#183D32]/80 hover:text-[#183D32] hover:bg-[#FAFAF7] transition font-medium"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mt-6 pt-4 border-t border-[#E4EAE6]">
                <a
                  href="#deletion-guide"
                  className="flex items-center justify-between text-xs font-bold text-[#2E7D5B] hover:underline"
                >
                  <span>Data Deletion Instructions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-8">
            <PrivacySections />

            {/* Dedicated Data Deletion Guide */}
            <div id="deletion-guide" className="scroll-mt-24">
              <DataDeletionGuide />
            </div>
          </div>
        </div>
      </main>

      {/* 4. FOOTER */}
      <footer className="border-t border-[#E4EAE6] bg-[#FAFAF7] py-10 text-xs text-[#183D32]/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <TrendPostLogo className="w-5 h-5" />
            <span className="font-semibold text-[#183D32]">TrendPost AI</span>
            <span>&copy; 2026 All rights reserved.</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-[#183D32] transition">Home</Link>
            <Link href="/privacy" className="text-[#183D32] font-semibold underline">Privacy Policy</Link>
            <Link href="/auth/login" className="hover:text-[#183D32] transition">Dashboard Login</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React from 'react';
import { EditorialHeader } from '@/components/editorial/EditorialHeader';
import { EditorialHero } from '@/components/editorial/EditorialHero';
import { EditorialApproach } from '@/components/editorial/EditorialApproach';
import { EditorialCaseStudies } from '@/components/editorial/EditorialCaseStudies';
import { EditorialDisciplines } from '@/components/editorial/EditorialDisciplines';
import { EditorialTicketGrid } from '@/components/editorial/EditorialTicketGrid';
import { EditorialStatsQuote } from '@/components/editorial/EditorialStatsQuote';
import { EditorialFooter } from '@/components/editorial/EditorialFooter';

export const metadata = {
  title: 'TrendPost AI | Fashion & Media Social Art Direction',
  description: 'Autonomous AI social publishing, visual direction, and official Meta OAuth integration for forward-thinking creators and brands.',
};

export default function EditorialLandingPage() {
  return (
    <div className="min-h-screen bg-[#C8102E] text-[#151111] selection:bg-[#151111] selection:text-[#F8F3F0] relative overflow-x-hidden font-sans">
      {/* Subtle Background Scanline Texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-20 z-0"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(0,0,0,0.06) 0px, rgba(0,0,0,0.06) 1px, transparent 1px, transparent 3px)',
        }}
        aria-hidden="true"
      />

      {/* Main Editorial Flow */}
      <div className="relative z-10 pt-4">
        <EditorialHeader />
        <main>
          <EditorialHero />
          <EditorialApproach />
          <EditorialCaseStudies />
          <EditorialDisciplines />
          <EditorialTicketGrid />
          <EditorialStatsQuote />
        </main>
        <EditorialFooter />
      </div>
    </div>
  );
}

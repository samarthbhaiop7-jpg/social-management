'use client';

import React from 'react';
import Image from 'next/image';

export function EditorialApproach() {
  return (
    <section className="px-4 md:px-8 max-w-7xl mx-auto w-full py-16 border-t border-black/15">
      {/* Top micro info row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pb-8 border-b border-black/10">
        <div className="md:col-span-5 flex items-center gap-3">
          <div className="flex -space-x-2 overflow-hidden">
            <div className="relative w-9 h-9 rounded-full ring-2 ring-[#C8102E] overflow-hidden bg-black">
              <Image
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                alt="Creator 1"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative w-9 h-9 rounded-full ring-2 ring-[#C8102E] overflow-hidden bg-black">
              <Image
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80"
                alt="Creator 2"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative w-9 h-9 rounded-full ring-2 ring-[#C8102E] overflow-hidden bg-black">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                alt="Creator 3"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#151111]">Autonomous creative pipeline</p>
            <p className="text-[11px] font-mono text-black/60">Multi-channel & aesthetic</p>
          </div>
        </div>

        <div className="md:col-span-7 md:text-right">
          <p className="text-sm font-medium text-black/80">
            Art direction and automated distribution for elite social brands.
          </p>
        </div>
      </div>

      {/* Main Philosophy Manifesto */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-10">
        <div className="md:col-span-3">
          <span className="font-mono text-xs uppercase tracking-widest text-black/60">
            [ 01 ] Approach
          </span>
        </div>
        <div className="md:col-span-9 space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.1] text-[#151111]">
            Every visual world begins with an idea. Character, clothing and cadence give the account its point of view. A quiet gesture, a strong silhouette and a feed that stays with you.
          </h2>
          <p className="text-black/75 text-base md:text-lg max-w-2xl leading-relaxed">
            TrendPost AI works across social campaigns, editorial drops, and automated content calendars. Styling, light, and a considered post sequence give each account its own signature presence.
          </p>
        </div>
      </div>
    </section>
  );
}

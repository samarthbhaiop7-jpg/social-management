'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SHOWCASE_TICKETS } from './data';

export function EditorialTicketGrid() {
  return (
    <section id="concepts" className="px-4 md:px-8 max-w-7xl mx-auto w-full py-16 border-t border-black/15">
      {/* Header */}
      <div className="mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-black/60 block mb-2">
          [ 04 ] Concept worlds
        </span>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight text-[#151111] mb-4">
          Concept worlds
        </h2>
        <p className="text-black/75 text-base md:text-lg max-w-2xl leading-relaxed">
          Feature matrices and visual systems exploring character, queue velocity, and encrypted account delivery.
        </p>
      </div>

      {/* Grid of Perforated Ticket Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SHOWCASE_TICKETS.map((ticket) => (
          <div
            key={ticket.id}
            className="relative bg-[#F8F3F0] text-[#151111] rounded-2xl p-5 border border-black/15 shadow-sm hover:shadow-md transition-all flex flex-col justify-between min-h-[160px] overflow-hidden group"
          >
            {/* Perforated side notches */}
            <span className="absolute top-[62%] -left-2.5 w-5 h-5 rounded-full bg-[#C8102E] border border-black/10" />
            <span className="absolute top-[62%] -right-2.5 w-5 h-5 rounded-full bg-[#C8102E] border border-black/10" />

            {/* Top Section */}
            <div className="text-center pt-2 pb-5">
              <h3 className="font-black text-lg md:text-xl tracking-tight uppercase group-hover:text-[#C8102E] transition-colors">
                {ticket.title}
              </h3>
            </div>

            {/* Dashed Perforation Line */}
            <div className="w-full border-b border-dashed border-black/20 my-1" />

            {/* Bottom Metadata Section */}
            <div className="pt-2 text-xs font-mono">
              <div className="flex items-center gap-1.5 font-semibold text-black/80">
                <span className="w-1.5 h-1.5 bg-[#151111]" />
                <span className="truncate">{ticket.category}</span>
              </div>
              <p className="text-[10px] text-black/50 mt-0.5 tracking-wider uppercase">
                {ticket.type}
              </p>
            </div>
          </div>
        ))}

        {/* 9th Dark Summary Card */}
        <div className="relative bg-[#151111] text-[#F8F3F0] rounded-2xl p-6 border border-black/30 shadow-xl flex flex-col justify-between min-h-[160px] sm:col-span-2 lg:col-span-2">
          <div>
            <p className="text-sm md:text-base font-medium leading-snug text-white/90">
              A collection of social architectures, from automated carousel distribution to high-res aesthetic curation.
            </p>
          </div>
          <div className="pt-4 border-t border-white/10 mt-4 flex justify-between items-center">
            <Link
              href="/auth/signup"
              className="text-xs font-mono uppercase tracking-wider text-white/70 hover:text-[#C8102E] flex items-center gap-1.5 transition-colors"
            >
              <span>Explore all concepts</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

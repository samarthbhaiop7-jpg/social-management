'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { DISCIPLINES } from './data';
import { Discipline } from './types';

export function EditorialDisciplines() {
  const [activeTab, setActiveTab] = useState<Discipline>(DISCIPLINES[0]);

  return (
    <section id="disciplines" className="px-4 md:px-8 max-w-7xl mx-auto w-full py-16 border-t border-black/15">
      {/* Header */}
      <div className="mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-black/60 block mb-2">
          [ 03 ] Services
        </span>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight text-[#151111] mb-4">
          What we do
        </h2>
        <p className="text-black/75 text-base md:text-lg max-w-2xl leading-relaxed">
          Four connected disciplines. Each account finds its own balance of character, visual rhythm, light and automated velocity.
        </p>
      </div>

      {/* 4 Tabs Selector */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-6" role="tablist">
        {DISCIPLINES.map((item) => {
          const isActive = activeTab.id === item.id;
          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(item)}
              className={`text-left p-4 md:p-5 rounded-2xl transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#151111] text-[#F8F3F0] shadow-xl'
                  : 'bg-black/5 hover:bg-black/10 text-[#151111]'
              }`}
            >
              <div className="flex justify-between items-center text-xs font-mono mb-3">
                <span className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#C8102E]' : 'bg-black/30'}`} />
                  <span>[ {item.number} ]</span>
                </span>
                <span className={isActive ? 'text-white/40' : 'text-black/40'}>{item.count}</span>
              </div>
              <h3 className="font-bold text-base md:text-lg tracking-tight">{item.title}</h3>
            </button>
          );
        })}
      </div>

      {/* Active Discipline Content Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-[#151111] text-[#F8F3F0] border border-black/30 shadow-2xl">
        <div className="lg:col-span-6 relative min-h-[350px] lg:min-h-[440px] bg-black">
          <Image
            src={activeTab.imageSrc}
            alt={activeTab.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center opacity-90 transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
          <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase border border-white/10">
            {activeTab.tag}
          </div>
        </div>

        <div className="lg:col-span-6 p-6 md:p-10 flex flex-col justify-between">
          <div>
            <h4 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-white">
              {activeTab.description}
            </h4>
          </div>

          <div className="border-t border-white/10 pt-6 mt-6">
            <p className="font-mono text-white/40 uppercase tracking-widest text-xs mb-4">
              [ DELIVERABLES ]
            </p>
            <ul className="space-y-2.5">
              {activeTab.deliverables.map((deliv, idx) => (
                <li key={idx} className="flex items-center gap-3 text-sm font-medium text-white/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8102E]" />
                  <span>{deliv}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Layers } from 'lucide-react';

export const PagesHero: React.FC = () => {
  return (
    <section className="bg-[#F9F9F9] pt-20 pb-16 px-6 md:px-12 lg:px-24 border-b border-neutral-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">
            <Layers size={14} /> Site Blueprint
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight">
            Explore Layouts & <br />Internal Pages
          </h1>
        </div>
        <p className="text-neutral-500 text-sm max-w-md leading-relaxed">
          A complete index of alternative designs, specialized dashboards, and content architectures crafted for the Resonator system.
        </p>
      </div>
    </section>
  );
};
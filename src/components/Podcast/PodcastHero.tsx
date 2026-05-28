import React, { useState } from 'react';
import { Mic, SlidersHorizontal } from 'lucide-react';

const categories = ["All Episodes", "Design Strategy", "Typography", "Tech Trends", "Development"];

export const PodcastHero: React.FC = () => {
  const [activeTab, setActiveTab] = useState("All Episodes");

  return (
    <section className="bg-[#FAF9F6] pt-20 pb-12 px-6 md:px-12 lg:px-24 border-b border-neutral-200/60">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">
              <Mic size={14} className="text-neutral-500" /> Live Audio Feed
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight">
              Episodes & Archives
            </h1>
          </div>
          <p className="text-neutral-500 text-sm max-w-sm leading-relaxed">
            Deep dives into visual languages, front-end architecture, and design theory. Stream instantly or check out show notes.
          </p>
        </div>

        {/* Dynamic Category Navigation Filters */}
        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-neutral-200/50">
          <div className="text-neutral-400 mr-2 flex items-center gap-1 text-xs font-bold uppercase tracking-wider">
            <SlidersHorizontal size={12} /> Filter:
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                activeTab === cat 
                  ? 'bg-neutral-900 text-white shadow-xs' 
                  : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
import React, { useState } from 'react';
import { PenTool, Search } from 'lucide-react';

const tags = ["All Articles", "Design Insights", "Interviews", "Case Studies", "Audio Tech"];

export const BlogHero: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState("All Articles");

  return (
    <section className="bg-[#FAF9F6] pt-20 pb-12 px-6 md:px-12 lg:px-24 border-b border-neutral-200/60">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">
              <PenTool size={14} className="text-neutral-500" /> Notebook & Journal
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight">
              The Editorial Desk
            </h1>
          </div>

          {/* Clean Inline Search Field */}
          <div className="relative w-full md:w-64 shrink-0">
            <input 
              type="text" 
              placeholder="Search articles..." 
              className="w-full bg-white border border-neutral-200 text-xs font-medium px-4 py-2.5 pl-9 rounded-full focus:outline-hidden focus:border-neutral-900 transition-colors"
            />
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
          </div>
        </div>

        {/* Categories / Tag Strip */}
        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-neutral-200/50">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                selectedTag === tag 
                  ? 'bg-neutral-900 text-white shadow-xs' 
                  : 'bg-white/80 text-neutral-600 hover:bg-neutral-100 border border-neutral-200/60'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
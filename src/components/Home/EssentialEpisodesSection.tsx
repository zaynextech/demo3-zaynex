import React, { useState } from 'react';
import { Headphones, Play, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EpisodeItem {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
}

const essentials: EpisodeItem[] = [
  {
    id: 1,
    title: "Episode 1 • Architecture Strategy",
    category: "Design Strategy",
    description: "Analyzing minimal structures, luxury spaces, and functional layout logic models.",
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Episode 2 • Core Typographic Grid",
    category: "Typography",
    description: "How micro-spacing scales influence user retention and platform readability rates.",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Episode 3 • Full-Stack Operations",
    category: "Technology",
    description: "Building resilient, fast web engines with optimized runtime deployment layers.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=400&auto=format&fit=crop"
  }
];

export const EssentialEpisodesSection: React.FC = () => {
  const [activeEpisode, setActiveEpisode] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
      
      {/* Top Banner Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12 border-b border-neutral-100 pb-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight">
            Essential episodes:
          </h2>
          <p className="text-xs text-neutral-400 font-medium mt-1">
            Curated benchmark series highlighting best practices.
          </p>
        </div>
        
        <Link
          to="/podcast" 
          className="inline-flex items-center gap-1 text-xs font-bold tracking-wide uppercase text-neutral-900 border-b-2 border-neutral-900 pb-1 hover:text-neutral-600 hover:border-neutral-400 transition-colors shrink-0"
        >
          View all episodes <ArrowUpRight size={14} />
        </Link>
        
      </div>

      {/* Grid Assembly */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
        {essentials.map((episode) => (
          <div 
            key={episode.id} 
            className="group cursor-pointer flex flex-col justify-between"
            onMouseEnter={() => setActiveEpisode(episode.id)}
            onMouseLeave={() => setActiveEpisode(null)}
          >
            <div>
              {/* Media Asset Frame Container */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-xs bg-neutral-100 mb-4 border border-neutral-100/50">
                <img 
                  src={episode.image} 
                  alt={episode.title} 
                  className="w-full h-full object-cover grayscale-5 transition-transform duration-700 ease-out group-hover:scale-102 group-hover:grayscale-0"
                />
                
                {/* Micro Overhead Floating Icon Badge */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-white/90 backdrop-blur-xs rounded-full flex items-center justify-center shadow-xs text-neutral-800 transition-all duration-300 group-hover:bg-neutral-900 group-hover:text-white">
                  <Headphones size={13} />
                </div>

                {/* Glassmorphic Play Slide-Up Action Bar Panel */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-linear-to-t from-black/50 via-black/10 to-transparent flex items-end">
                  <div className="w-full bg-white/90 backdrop-blur-md rounded-xl p-3 flex items-center justify-between border border-white/20 shadow-lg">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-neutral-900 text-white flex items-center justify-center shadow-xs">
                        <Play size={12} fill="currentColor" className="ml-0.5" />
                      </div>
                      <div className="text-left">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Stream Live</p>
                        <p className="text-xs font-bold text-neutral-900">Listen to Archive</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-neutral-500 bg-neutral-100 px-1.5 py-0.5 rounded-sm">
                      MP3
                    </span>
                  </div>
                </div>
              </div>

              {/* Metadata Details Row */}
              <div className="space-y-1 transform group-hover:translate-x-0.5 transition-transform duration-300 px-1">
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-neutral-400">
                  {episode.category}
                </span>
                
                <h3 className="text-base font-bold text-neutral-900 tracking-tight leading-snug group-hover:text-neutral-700 transition-colors line-clamp-1">
                  {episode.title}
                </h3>
                
                <p className="text-xs text-neutral-500 leading-relaxed line-clamp-2 pt-0.5">
                  {episode.description}
                </p>
              </div>
            </div>

            {/* Micro bottom navigation anchor link */}
            <div className="pt-3 px-1 mt-auto">
              <span className={`text-[11px] font-bold uppercase tracking-wider transition-all duration-300 ${activeEpisode === episode.id ? 'text-neutral-900 border-b border-neutral-900 pb-0.5' : 'text-neutral-400'}`}>
                Episode notes →
              </span>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};
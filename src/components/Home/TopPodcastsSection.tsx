import React from 'react';
import { Headphones, ChevronLeft, ChevronRight } from 'lucide-react';

interface PodcastCard {
  id: number;
  title: string;
  episode: string;
  category: string;
  image: string;
}

const podcasts: PodcastCard[] = [
  {
    id: 1,
    title: "SRKP selects: open your mind easy",
    episode: "Episode 7",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "SRKP selects: keep your watch",
    episode: "Episode 8",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "SRKP selects: history repeating",
    episode: "Episode 9",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop"
  }
];

export const TopPodcastsSection: React.FC = () => {
  // Triplicating the list ensures seamless infinite coverage across ultra-wide viewports
  const infinitePodcasts = [...podcasts, ...podcasts, ...podcasts];

  return (
    <section className="py-24 bg-[#FAF9F6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        {/* Section Header */}
        <div className="text-center mb-16 relative">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">Top podcasts:</h2>
          <p className="text-xs text-neutral-400 font-medium mt-2">Discover the selection of the most popular podcasts.</p>
          
          {/* Custom Slider Navigation Controls */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-2">
            <button aria-label="Previous Page" className="w-8 h-8 rounded-full bg-white hover:bg-neutral-900 hover:text-white border border-neutral-200 flex items-center justify-center transition-colors shadow-xs">
              <ChevronLeft size={14} />
            </button>
            <button aria-label="Next Page" className="w-8 h-8 rounded-full bg-white hover:bg-neutral-900 hover:text-white border border-neutral-200 flex items-center justify-center transition-colors shadow-xs">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Infinite Moving Marquee Wrapper */}
      <div className="w-full overflow-hidden relative pause-on-hover">
        {/* Soft edge gradients for a premium editorial transition fade */}
        <div className="absolute inset-y-0 left-0 w-24 bg-linear-to-r from-[#FAF9F6] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-24 bg-linear-to-l from-[#FAF9F6] to-transparent z-10 pointer-events-none"></div>

        {/* Scrolling flex track container */}
        <div className="flex gap-6 w-max animate-marquee-reverse will-change-transform">
          {infinitePodcasts.map((item, index) => (
            <div 
              key={`${item.id}-${index}`} 
              className="w-[320px] md:w-95 shrink-0 bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-neutral-100/60 flex flex-col sm:flex-row group transition-all duration-300 hover:shadow-md"
            >
              <div className="w-full sm:w-1/2 aspect-square relative overflow-hidden bg-neutral-100">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale-20 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute top-3 left-3 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-xs text-neutral-800">
                  <Headphones size={12} />
                </div>
              </div>
              
              <div className="w-full sm:w-1/2 p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-neutral-400">
                    {item.episode} • {item.category}
                  </span>
                  <h3 className="text-sm font-bold text-neutral-900 tracking-tight mt-2 line-clamp-3 leading-snug group-hover:text-neutral-700 transition-colors">
                    {item.title}
                  </h3>
                </div>
                <a href="#" className="text-[11px] font-bold text-neutral-900 mt-4 group/link flex items-center gap-1">
                  Episode page <span className="group-hover/link:translate-x-0.5 transition-transform">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Indicator Dots */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex justify-center items-center gap-2 mt-12">
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-800 cursor-pointer"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 hover:bg-neutral-400 cursor-pointer transition-colors"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 hover:bg-neutral-400 cursor-pointer transition-colors"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 hover:bg-neutral-400 cursor-pointer transition-colors"></span>
        </div>
      </div>
    </section>
  );
};
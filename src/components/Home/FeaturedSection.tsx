import React from 'react';
import { Play, Headphones, ArrowRight } from 'lucide-react';

interface EpisodeCard {
  id: number;
  title: string;
  episode: string;
  category: string;
  duration: string;
  image: string;
  badge?: string;
}

const stackedEpisodes: EpisodeCard[] = [
  {
    id: 1,
    title: "Timmy Mike: breaking down the nature of design",
    episode: "Episode 1",
    category: "Typography",
    duration: "13 mins",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
    badge: "New Release"
  },
  {
    id: 2,
    title: "Best places to look for deep geometric patterns",
    episode: "Episode 2",
    category: "Inspiration",
    duration: "24 mins",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
    badge: "Trending"
  },
  {
    id: 3,
    title: "Acoustic management strategies for home spaces",
    episode: "Episode 3",
    category: "Audio Tech",
    duration: "18 mins",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=600&auto=format&fit=crop"
  }
];

export const FeaturedSection: React.FC = () => {
  return (
    <section className="py-12 md:py-24 px-4 sm:px-6 md:px-12 lg:px-24 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Typography Side */}
        <div className="lg:col-span-5 order-2 lg:order-1 space-y-4 md:space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-neutral-400">
            <span className="w-2 h-2 rounded-full bg-neutral-900 animate-pulse"></span>
            Featured Series
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 leading-[1.15]">
            Best places to find <br />design inspiration
          </h2>
          
          <p className="text-neutral-500 text-sm leading-relaxed max-w-md mx-auto lg:mx-0">
            Dive deep into interactive design philosophies, minimal spatial layouts, and conversations with creators structuring the modern visual landscapes.
          </p>

          <div className="pt-2 md:pt-4">
            <a href="#" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-900 border-b-2 border-neutral-900 pb-1 hover:text-neutral-600 hover:border-neutral-400 transition-all group">
              Browse archive feed <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Right Animated Overlapping Stack Cards Side */}
        <div className="lg:col-span-7 order-1 lg:order-2 flex justify-center items-center min-h-95 sm:min-h-115 md:min-h-135 relative px-2 sm:px-4">
          
          {/* Subtle Grid Background Accent */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e5e5_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e5_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35 pointer-events-none"></div>

          {/* Responsive Deck Container */}
          <div className="relative w-47.5 sm:w-62.5 md:w-75 aspect-3/4 group/deck">
            
            {/* CARD 3 (Back Card) */}
            <div className="absolute inset-0 bg-white rounded-2xl sm:rounded-3xl p-2 sm:p-3 shadow-[0_10px_35px_rgba(0,0,0,0.04)] border border-neutral-100 flex flex-col justify-between transition-all duration-500 ease-out 
              transform -translate-x-6 -rotate-6 scale-90 origin-bottom
              sm:-translate-x-12 sm:-rotate-12
              md:-translate-x-16
              group-hover/deck:-translate-x-16 group-hover/deck:-rotate-12 group-hover/deck:scale-95
              sm:group-hover/deck:-translate-x-24 sm:group-hover/deck:-rotate-14
              md:group-hover/deck:-translate-x-32 md:group-hover/deck:-rotate-16
              hover:scale-100! hover:z-30! hover:-translate-y-4">
              
              <div className="relative w-full aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-neutral-100">
                <img src={stackedEpisodes[2].image} alt={stackedEpisodes[2].title} className="w-full h-full object-cover grayscale-15" />
                <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-6 h-6 sm:w-7 sm:h-7 bg-black rounded-full flex items-center justify-center text-white shadow-xs">
                  <Headphones size={10} className="sm:w-3 sm:h-3" />
                </div>
              </div>
              
              <div className="mt-2 sm:mt-3 px-0.5 sm:px-1 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-neutral-400">{stackedEpisodes[2].episode} • {stackedEpisodes[2].category}</span>
                  <h3 className="text-[10px] sm:text-xs font-bold text-neutral-900 tracking-tight mt-0.5 sm:mt-1 line-clamp-2 leading-tight">{stackedEpisodes[2].title}</h3>
                </div>
                <button className="w-full bg-neutral-900 hover:bg-neutral-800 text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wider py-2 sm:py-2.5 rounded-lg sm:rounded-xl transition-colors mt-2 sm:mt-3 flex items-center justify-center gap-1 sm:gap-1.5">
                  <Play size={8} fill="currentColor" className="sm:w-2 sm:h-2" /> Listen Now
                </button>
              </div>
            </div>

            {/* CARD 2 (Middle Card) */}
            <div className="absolute inset-0 bg-white rounded-2xl sm:rounded-3xl p-2 sm:p-3 shadow-[0_15px_40px_rgba(0,0,0,0.05)] border border-neutral-100 flex flex-col justify-between transition-all duration-500 ease-out z-10
              transform translate-x-6 rotate-6 scale-90 origin-bottom
              sm:translate-x-12 sm:rotate-12
              md:translate-x-16
              group-hover/deck:translate-x-16 group-hover/deck:rotate-12 group-hover/deck:scale-95
              sm:group-hover/deck:translate-x-24 sm:group-hover/deck:rotate-14
              md:group-hover/deck:translate-x-32 md:group-hover/deck:rotate-16
              hover:scale-100! hover:z-30! hover:-translate-y-4">
              
              <div className="relative w-full aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-neutral-100">
                <img src={stackedEpisodes[1].image} alt={stackedEpisodes[1].title} className="w-full h-full object-cover grayscale-15" />
                <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-6 h-6 sm:w-7 sm:h-7 bg-black rounded-full flex items-center justify-center text-white shadow-xs">
                  <Headphones size={10} className="sm:w-3 sm:h-3" />
                </div>
                {stackedEpisodes[1].badge && (
                  <span className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 bg-white/90 backdrop-blur-xs text-[8px] sm:text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-md text-neutral-800">
                    {stackedEpisodes[1].badge}
                  </span>
                )}
              </div>
              
              <div className="mt-2 sm:mt-3 px-0.5 sm:px-1 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-neutral-400">{stackedEpisodes[1].episode} • {stackedEpisodes[1].category}</span>
                  <h3 className="text-[10px] sm:text-xs font-bold text-neutral-900 tracking-tight mt-0.5 sm:mt-1 line-clamp-2 leading-tight">{stackedEpisodes[1].title}</h3>
                </div>
                <button className="w-full bg-neutral-900 hover:bg-neutral-800 text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wider py-2 sm:py-2.5 rounded-lg sm:rounded-xl transition-colors mt-2 sm:mt-3 flex items-center justify-center gap-1 sm:gap-1.5">
                  <Play size={8} fill="currentColor" className="sm:w-2 sm:h-2" /> Listen Now
                </button>
              </div>
            </div>

            {/* CARD 1 (Front Main Center Card) */}
            <div className="absolute inset-0 bg-white rounded-2xl sm:rounded-3xl p-2 sm:p-3 shadow-[0_25px_50px_rgba(0,0,0,0.08)] border border-neutral-100 flex flex-col justify-between transition-all duration-500 ease-out z-20
              transform -translate-y-1 scale-100 origin-bottom
              sm:-translate-y-2
              group-hover/deck:-translate-y-4 sm:group-hover/deck:-translate-y-6
              hover:scale-105! hover:z-30!">
              
              <div className="relative w-full aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-neutral-100">
                <img src={stackedEpisodes[0].image} alt={stackedEpisodes[0].title} className="w-full h-full object-cover grayscale-5" />
                <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-6 h-6 sm:w-7 sm:h-7 bg-black rounded-full flex items-center justify-center text-white shadow-xs">
                  <Headphones size={10} className="sm:w-3 sm:h-3" />
                </div>
                {stackedEpisodes[0].badge && (
                  <span className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 bg-neutral-900 text-white text-[8px] sm:text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-md shadow-xs">
                    {stackedEpisodes[0].badge}
                  </span>
                )}
              </div>
              
              <div className="mt-2 sm:mt-3 px-0.5 sm:px-1 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-neutral-400">
                    <span>{stackedEpisodes[0].episode}</span>
                    <span className="font-mono font-medium text-neutral-500">{stackedEpisodes[0].duration}</span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-neutral-900 tracking-tight mt-0.5 sm:mt-1 line-clamp-2 leading-tight">{stackedEpisodes[0].title}</h3>
                </div>
                
                <button className="w-full bg-neutral-900 hover:bg-black text-white text-[10px] sm:text-xs font-semibold uppercase tracking-wider py-2.5 sm:py-3 rounded-lg sm:rounded-xl transition-all mt-2 sm:mt-3 flex items-center justify-center gap-1.5 sm:gap-2 shadow-xs transform active:scale-98">
                  <Play size={10} fill="currentColor" className="ml-0.5 sm:w-3 sm:h-3" /> Play Episode
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
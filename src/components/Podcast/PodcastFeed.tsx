import React from 'react';
import { Play, Clock, ArrowRight } from 'lucide-react';

interface Episode {
  id: string;
  number: string;
  category: string;
  title: string;
  duration: string;
  description: string;
  image: string;
}

const episodes: Episode[] = [
  {
    id: "ep-03",
    number: "Episode 3",
    category: "Typography & Layout",
    title: "The power of white space in technical documentation",
    duration: "42:15",
    description: "In this episode, we break down why density ruins clarity. We look at complex dashboard wireframes, text-heavy manuals, and how micro-spacing influences user retention rates.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "ep-02",
    number: "Episode 2",
    category: "Design Strategy",
    title: "Best places to find architectural & design inspiration",
    duration: "38:40",
    description: "Exploring organic geometries, desert landscapes, and minimalist environments. We discuss how outside-the-box spatial structures can inspire web view layouts and grid engines.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "ep-01",
    number: "Episode 1",
    category: "Tech Trends",
    title: "Timmy Mike: breaking down the future nature of design",
    duration: "51:02",
    description: "Our pilot layout discussion focusing on tools, system structures, and the shifting landscape of full-stack design components. Everything you need to scale from concept to client production.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop"
  }
];

export const PodcastFeed: React.FC = () => {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
      <div className="space-y-24">
        {episodes.map((ep) => (
          <div key={ep.id} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center group">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-neutral-900 px-2.5 py-1 bg-neutral-100 rounded-md">
                  {ep.number}
                </span>
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  • {ep.category}
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 group-hover:text-neutral-700 transition-colors leading-tight">
                {ep.title}
              </h2>

              {/* Quick Play Trigger Bar */}
              <div className="flex items-center gap-4 py-2">
                <button className="w-10 h-10 rounded-full bg-neutral-900 text-white hover:bg-neutral-800 flex items-center justify-center transition-colors shadow-xs shrink-0">
                  <Play size={14} fill="currentColor" className="ml-0.5" />
                </button>
                <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-mono">
                  <Clock size={14} /> {ep.duration} mins
                </div>
              </div>

              <p className="text-sm text-neutral-500 leading-relaxed max-w-2xl">
                {ep.description}
              </p>

              <div className="pt-2">
                <a href="#" className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-900 hover:gap-2 transition-all group/link">
                  View show notes & references <ArrowRight size={14} className="text-neutral-400 group-hover/link:text-neutral-900 transition-colors" />
                </a>
              </div>
            </div>

            {/* Right Media Aspect Card */}
            <div className="lg:col-span-5 relative">
              <div className="w-full aspect-4/3 rounded-2xl overflow-hidden shadow-xs border border-neutral-100/70">
                <img 
                  src={ep.image} 
                  alt={ep.title} 
                  className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 group-hover:scale-101 transition-all duration-700 ease-out"
                />
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};
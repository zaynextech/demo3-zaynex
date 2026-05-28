import React from 'react';
import { Smartphone, Headphones, Music, Radio } from 'lucide-react';

export const PodcastSubscribe: React.FC = () => {
  return (
    <section className="py-16 bg-neutral-900 text-white px-6 md:px-12 lg:px-24 rounded-t-3xl">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Never miss an episode
          </h2>
          <p className="text-neutral-400 text-xs font-medium mt-1">
            Subscribe on your favorite platforms to get instant notifications every Tuesday.
          </p>
        </div>

        {/* Aggregator Network Triggers */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full lg:w-auto">
          <a href="#" className="flex items-center justify-center gap-2.5 bg-neutral-800 hover:bg-neutral-700/80 px-5 py-3 rounded-xl transition-colors border border-neutral-700/40 text-xs font-semibold">
            <Radio size={14} className="text-rose-400" /> Apple Pods
          </a>
          <a href="#" className="flex items-center justify-center gap-2.5 bg-neutral-800 hover:bg-neutral-700/80 px-5 py-3 rounded-xl transition-colors border border-neutral-700/40 text-xs font-semibold">
            <Headphones size={14} className="text-green-400" /> Spotify
          </a>
          <a href="#" className="flex items-center justify-center gap-2.5 bg-neutral-800 hover:bg-neutral-700/80 px-5 py-3 rounded-xl transition-colors border border-neutral-700/40 text-xs font-semibold">
            <Music size={14} className="text-orange-400" /> Soundcloud
          </a>
          <a href="#" className="flex items-center justify-center gap-2.5 bg-neutral-800 hover:bg-neutral-700/80 px-5 py-3 rounded-xl transition-colors border border-neutral-700/40 text-xs font-semibold">
            <Smartphone size={14} className="text-blue-400" /> Overcast
          </a>
        </div>
      </div>
    </section>
  );
};
import React, { useState } from 'react';
import { ShoppingBag, Grid3X3, List } from 'lucide-react';

const collections = ["All Products", "Audio Hardware", "Apparel", "Print Magazines", "Digital Tools"];

export const ShopHero: React.FC = () => {
  const [activeCollection, setActiveCollection] = useState("All Products");

  return (
    <section className="bg-[#FAF9F6] pt-20 pb-12 px-6 md:px-12 lg:px-24 border-b border-neutral-200/60">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">
              <ShoppingBag size={14} className="text-neutral-500" /> Resonator Supply
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight">
              Curated Equipment <br />& Merchandise
            </h1>
          </div>
          <p className="text-neutral-500 text-sm max-w-sm leading-relaxed">
            Premium gear, high-grade acoustic accessories, and limited print collections curated carefully to upgrade your physical workspace.
          </p>
        </div>

        {/* Collection Grid Submenu Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-200/50">
          <div className="flex flex-wrap gap-2">
            {collections.map((col) => (
              <button
                key={col}
                onClick={() => setActiveCollection(col)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                  activeCollection === col 
                    ? 'bg-neutral-900 text-white shadow-xs' 
                    : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200/60'
                }`}
              >
                {col}
              </button>
            ))}
          </div>

          {/* Grid Style Layout Toggles */}
          <div className="hidden sm:flex items-center gap-1.5 text-neutral-400 bg-white border border-neutral-200/60 p-1 rounded-lg">
            <button aria-label="Grid view" className="p-1.5 rounded-md bg-neutral-100 text-neutral-900">
              <Grid3X3 size={14} />
            </button>
            <button aria-label="List view" className="p-1.5 rounded-md hover:bg-neutral-50 hover:text-neutral-600 transition-colors">
              <List size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
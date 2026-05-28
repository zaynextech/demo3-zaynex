import React from 'react';
import { ArrowUpRight } from 'lucide-react';


const pageCategories = [
  {
    group: "Core Variations",
    items: [
      {
        title: "About the Host",
        category: "Biography",
        description: "Elegant profile view featuring micro-timelines, credentials, and custom audio introductions.",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
        badge: "Popular"
      },
      {
        title: "Our Team & Guests",
        category: "Directory",
        description: "Grid directory highlighting repeating panelists, key production members, and frequent guest stars.",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop"
      }
    ]
  },
  {
    group: "Media & Archive Layouts",
    items: [
      {
        title: "Split-Screen Archive",
        category: "Podcast Feed",
        description: "An asymmetric feed maximizing visual impact with side-by-side sticky audio waveform modules.",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: "Grid Block Showcase",
        category: "Galleries",
        description: "Minimalist, 3-column square artwork layout optimizing cover displays and category classification.",
        image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=600&auto=format&fit=crop",
        badge: "New v4"
      },
      {
        title: "Creative Shop Grid",
        category: "E-Commerce",
        description: "Custom storefront architecture for digital merchandise, audiobooks, and hardware bundles.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop"
      }
    ]
  }
];

export const PagesGrid: React.FC = () => {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
      <div className="space-y-20">
        {pageCategories.map((section, idx) => (
          <div key={idx} className="space-y-8">
            {/* Category Subheading */}
            <div className="border-b border-neutral-200 pb-4">
              <h2 className="text-xl font-bold text-neutral-900 tracking-tight uppercase">
                {section.group}
              </h2>
            </div>

            {/* Sub-grid items */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {section.items.map((item, itemIdx) => (
                <div key={itemIdx} className="group cursor-pointer flex flex-col justify-between">
                  <div>
                    {/* Media Preview Box */}
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-neutral-100 mb-4 border border-neutral-200/50">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover grayscale-15 transition-all duration-700 group-hover:scale-102 group-hover:grayscale-0"
                      />
                      
                      {item.badge && (
                        <div className="absolute top-3 left-3 bg-neutral-900/90 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs">
                          {item.badge}
                        </div>
                      )}

                      {/* Hover Arrow Overlay */}
                      <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white text-neutral-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-sm">
                        <ArrowUpRight size={14} />
                      </div>
                    </div>

                    {/* Text Details */}
                    <span className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-bold text-neutral-900 tracking-tight mt-1 group-hover:text-neutral-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-neutral-500 mt-2 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-2">
                    <span className="text-xs font-bold text-neutral-900 group-hover:border-b border-neutral-900 pb-0.5 transition-all">
                      Preview layout →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
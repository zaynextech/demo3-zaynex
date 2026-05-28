import React from 'react';
import { Calendar, User, ArrowUpRight } from 'lucide-react';

interface Post {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  tag: string;
  image: string;
}

const mainPosts: Post[] = [
  {
    id: 1,
    title: "Behind the design: craft structural identities with pure contrast",
    excerpt: "Exploring the delicate balance of heavy black weights paired alongside delicate whitespace grids. We analyze brand aesthetics that successfully communicate a premium ethos with minimal decorations.",
    date: "May 24, 2026",
    author: "Elena Vance",
    tag: "Design Insights",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "How acoustic treatment transforms content retention rates",
    excerpt: "Technical metrics reveal that room echo significantly drains listener energy. Learn simple layout adjustments to reduce frequency feedback loops within home recording studio environments.",
    date: "May 18, 2026",
    author: "Marcus Brody",
    tag: "Audio Tech",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=800&auto=format&fit=crop"
  }
];

const trendingTitles = [
  "Building reliable typography foundations for multi-screen viewports",
  "An interview with Timmy Mike regarding user interfaces and minimalism",
  "Managing complex technical documentation files without code clutter",
  "The psychology behind standard audio cue placements in visual media"
];

export const BlogFeed: React.FC = () => {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Side: Heavy Post Stream */}
        <div className="lg:col-span-8 space-y-16">
          {mainPosts.map((post) => (
            <article key={post.id} className="group cursor-pointer space-y-4">
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-100 relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-101"
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md text-neutral-900 shadow-xs">
                  {post.tag}
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-neutral-400">
                <div className="flex items-center gap-1"><Calendar size={12} /> {post.date}</div>
                <div className="flex items-center gap-1"><User size={12} /> by {post.author}</div>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-neutral-900 group-hover:text-neutral-700 transition-colors leading-snug">
                {post.title}
              </h2>
              
              <p className="text-sm text-neutral-500 leading-relaxed max-w-3xl">
                {post.excerpt}
              </p>

              <div className="pt-2">
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-900 pb-0.5 group-hover:text-neutral-600 group-hover:border-neutral-400 transition-colors">
                  Read article <ArrowUpRight size={12} />
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Right Side: Sticky Editorial Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-8 space-y-12">
          {/* Trending Segment */}
          <div className="bg-[#FAF9F6] p-6 rounded-2xl border border-neutral-100/80">
            <h3 className="text-xs font-bold tracking-widest text-neutral-400 uppercase mb-6 pb-2 border-b border-neutral-200">
              Trending Reads
            </h3>
            <ul className="space-y-6">
              {trendingTitles.map((title, i) => (
                <li key={i} className="group/item cursor-pointer">
                  <span className="block text-[10px] font-mono text-neutral-400 mb-1">0{i + 1} .</span>
                  <h4 className="text-xs font-bold text-neutral-900 group-hover/item:text-neutral-600 transition-colors leading-normal line-clamp-2">
                    {title}
                  </h4>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Callout */}
          <div className="p-6 rounded-2xl border-2 border-dashed border-neutral-200 space-y-4">
            <h3 className="text-sm font-bold text-neutral-900 tracking-tight">
              Get show notes straight to your inbox
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              We send out dynamic code samples, reading lists, and layout templates once a week. No noise or spam.
            </p>
            <div className="space-y-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full text-xs font-medium px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-hidden focus:border-neutral-900 bg-white"
              />
              <button className="w-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-xl transition-colors shadow-xs">
                Subscribe
              </button>
            </div>
          </div>
        </aside>

      </div>
    </section>
  );
};
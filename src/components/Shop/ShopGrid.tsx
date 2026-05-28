import React from 'react';
import { Plus, Star } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: string;
  category: string;
  rating: number;
  image: string;
  tag?: string;
}

const productCatalog: Product[] = [
  {
    id: 1,
    name: "Resonator Studio Condenser Microphone v4",
    price: "$289.00",
    category: "Audio Hardware",
    rating: 5,
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=600&auto=format&fit=crop",
    tag: "Flagship"
  },
  {
    id: 2,
    name: "Limited Edition 'White Space' Heavy Hoodie",
    price: "$75.00",
    category: "Apparel",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=600&auto=format&fit=crop",
    tag: "Limited"
  },
  {
    id: 3,
    name: "Resonator Journal - Issue 01: Pure Contrast",
    price: "$32.00",
    category: "Print Magazines",
    rating: 5,
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Pro Acoustic Desk Isolated Shield Blocks",
    price: "$110.00",
    category: "Audio Hardware",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Minimalist Geometry Architecture Canvas Print",
    price: "$64.00",
    category: "Print Magazines",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Premium Dynamic Over-Ear Headphones (Matte Black)",
    price: "$199.00",
    category: "Audio Hardware",
    rating: 5,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=600&auto=format&fit=crop",
    tag: "Best Seller"
  }
];

export const ShopGrid: React.FC = () => {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
      {/* Product Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {productCatalog.map((product) => (
          <div key={product.id} className="group flex flex-col justify-between cursor-pointer">
            
            {/* Visual Frame wrapper */}
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-neutral-50 border border-neutral-100 mb-5">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale-12 transition-all duration-700 ease-out group-hover:scale-102 group-hover:grayscale-0"
              />

              {/* Top Corner Floating Labels */}
              {product.tag && (
                <div className="absolute top-4 left-4 bg-neutral-900/90 backdrop-blur-xs text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md shadow-xs">
                  {product.tag}
                </div>
              )}

              {/* Slide-Up Add To Basket Trigger Shield */}
              <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-linear-to-t from-black/40 via-black/10 to-transparent">
                <button className="w-full bg-white hover:bg-neutral-900 hover:text-white text-neutral-900 text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition-colors shadow-md flex items-center justify-center gap-2">
                  <Plus size={14} /> Add to Cart
                </button>
              </div>
            </div>

            {/* Meta Typography Details Row */}
            <div className="space-y-1.5 px-1">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                <span>{product.category}</span>
                <div className="flex items-center gap-0.5 text-amber-500">
                  <Star size={10} fill="currentColor" />
                  <span className="text-neutral-500 font-mono font-medium">{product.rating}</span>
                </div>
              </div>

              <h3 className="text-base font-bold text-neutral-900 tracking-tight leading-snug group-hover:text-neutral-700 transition-colors line-clamp-2">
                {product.name}
              </h3>

              <p className="text-sm font-mono font-bold text-neutral-900 pt-1">
                {product.price}
              </p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};
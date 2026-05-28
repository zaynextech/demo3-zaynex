import React from 'react';
import { Truck, ShieldCheck, RefreshCw, Headphones } from 'lucide-react';

const valueProps = [
  { icon: <Truck size={20} />, label: "Global Priority Shipping", desc: "Tracked dispatch routes worldwide" },
  { icon: <ShieldCheck size={20} />, label: "Secure Payment Layer", desc: "Fully encrypted processing gateways" },
  { icon: <RefreshCw size={20} />, label: "30-Day Guarantee", desc: "Hassle-free product return cycles" },
  { icon: <Headphones size={20} />, label: "Dedicated Support Hub", desc: "Expert response within 12 business hours" }
];

export const ShopBenefits: React.FC = () => {
  return (
    <section className="py-16 bg-[#FAF9F6] border-t border-neutral-200/60 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {valueProps.map((prop, idx) => (
          <div key={idx} className="flex items-start gap-4">
            <div className="text-neutral-800 bg-white p-3 rounded-xl border border-neutral-200/50 shadow-2xs shrink-0">
              {prop.icon}
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                {prop.label}
              </h4>
              <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                {prop.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
import React from 'react';
import { HelpCircle, ShieldAlert, Clock, Mail } from 'lucide-react';

const utilities = [
  { icon: <HelpCircle size={18} />, name: "FAQ page", desc: "Structured accordion view" },
  { icon: <ShieldAlert size={18} />, name: "404 Error", desc: "Clean broken link handler" },
  { icon: <Clock size={18} />, name: "Coming Soon", desc: "Countdown launcher screen" },
  { icon: <Mail size={18} />, name: "Contact Hub", desc: "Form with geographic metadata" }
];

export const PagesUtilities: React.FC = () => {
  return (
    <section className="py-16 bg-[#FAF9F6] px-6 md:px-12 lg:px-24 border-t border-neutral-200/50">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-xs font-bold tracking-widest text-neutral-400 uppercase mb-8">
          System & Utility Templates
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {utilities.map((util, index) => (
            <div 
              key={index} 
              className="bg-white p-5 rounded-xl border border-neutral-100 flex items-center gap-4 hover:shadow-xs transition-shadow duration-300 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-lg bg-neutral-50 flex items-center justify-center text-neutral-600 group-hover:bg-neutral-900 group-hover:text-white transition-colors duration-300">
                {util.icon}
              </div>
              <div>
                <h4 className="text-sm font-bold text-neutral-900">{util.name}</h4>
                <p className="text-xs text-neutral-400 mt-0.5">{util.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
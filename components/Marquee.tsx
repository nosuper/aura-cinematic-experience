
import React from 'react';
import { SERVICES } from '../constants';

const Marquee: React.FC = () => {
  return (
    <div className="py-24 bg-aura-void border-y border-white/5 overflow-hidden whitespace-nowrap">
      <div className="flex animate-marquee">
        {[...SERVICES, ...SERVICES].map((service, idx) => (
          <div key={idx} className="flex items-center mx-12">
            <span className="font-unbounded text-5xl md:text-7xl font-black text-transparent hover:text-aura-white transition-colors duration-500" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}>
              {service.toUpperCase()}
            </span>
            <div className="w-4 h-4 rounded-full bg-aura-accent mx-12 shadow-[0_0_15px_rgba(248,161,69,0.8)]" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
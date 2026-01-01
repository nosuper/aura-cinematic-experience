
import React from 'react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  return (
    <section id="services" className="relative bg-aura-black">
      <div className="flex flex-col md:flex-row min-h-screen">
        {/* Left Sticky Column */}
        <div className="w-full md:w-1/2 md:h-screen md:sticky md:top-0 p-12 md:p-24 flex flex-col justify-center border-r border-white/5">
           <h2 className="text-aura-accent text-xs uppercase tracking-[0.4em] mb-6">Our Capabilities</h2>
           <h3 className="font-unbounded text-5xl md:text-7xl font-black mb-12">WHAT WE<br />DELIVER.</h3>
           <p className="text-aura-accent/80 text-lg max-w-md leading-relaxed">
             We combine broadcast-grade technology with avant-garde creative direction to craft visual experiences that linger.
           </p>
           
           <div className="mt-16 space-y-8">
             {['Video Production', 'Livestreaming', 'Post-Production'].map((item, i) => (
               <div key={item} className="group cursor-default">
                  <span className="text-[10px] text-aura-accent/60 mb-2 block">0{i+1}</span>
                  <h4 className="text-2xl font-bold group-hover:text-aura-accent transition-colors">{item}</h4>
                  <div className="w-0 group-hover:w-full h-px bg-aura-accent transition-all duration-500 mt-2" />
               </div>
             ))}
           </div>
        </div>

        {/* Right Scrolling Column */}
        <div className="w-full md:w-1/2 p-6 md:p-12 space-y-24">
           {[1, 2, 3].map((i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: false, amount: 0.3 }}
               className="aspect-[3/4] bg-aura-void overflow-hidden group"
             >
                <img 
                  src={`https://picsum.photos/id/${i + 20}/800/1200`} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-aura-black to-transparent opacity-60" />
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

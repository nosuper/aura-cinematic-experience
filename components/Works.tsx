
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../constants';
import { ViewMode } from '../types';

const Works: React.FC = () => {
  const [view, setView] = useState<ViewMode>(ViewMode.GRID);

  return (
    <section id="works" className="py-32 px-8 bg-aura-black">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
        <div>
          <h2 className="text-aura-accent text-xs uppercase tracking-[0.4em] mb-4">Selected Works</h2>
          <h3 className="font-unbounded text-4xl md:text-6xl font-black tracking-tighter">THE PORTFOLIO</h3>
        </div>
        
        <div className="flex bg-aura-void p-1 rounded-full border border-white/10 w-fit">
          <button 
            onClick={() => setView(ViewMode.GRID)}
            className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest transition-all ${view === ViewMode.GRID ? 'bg-aura-accent text-aura-black' : 'text-aura-accent/60'}`}
          >
            Grid View
          </button>
          <button 
            onClick={() => setView(ViewMode.DYNAMIC)}
            className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest transition-all ${view === ViewMode.DYNAMIC ? 'bg-aura-accent text-aura-black' : 'text-aura-accent/60'}`}
          >
            Dynamic View
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === ViewMode.GRID ? (
          <motion.div 
            key="grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
          >
            {PROJECTS.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative cursor-pointer"
              >
                <div className="aspect-video overflow-hidden bg-aura-void relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-aura-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Hover Video Preview */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    <video 
                      autoPlay 
                      muted 
                      loop 
                      className="w-full h-full object-cover"
                    >
                      <source src={project.video} type="video/mp4" />
                    </video>
                  </div>
                </div>
                
                <div className="mt-6 flex justify-between items-start">
                  <div>
                    <span className="text-[10px] text-aura-accent uppercase tracking-widest block mb-2">{project.category}</span>
                    <h4 className="font-unbounded text-2xl font-black group-hover:text-aura-accent transition-colors">{project.title}</h4>
                  </div>
                  <div className="w-12 h-12 flex items-center justify-center border border-white/10 rounded-full group-hover:border-aura-accent group-hover:bg-aura-accent transition-all duration-300">
                     <svg className="w-4 h-4 text-white group-hover:text-aura-black transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                       <path d="M7 17L17 7M17 7H7M17 7V17" />
                     </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="dynamic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-[60vh] flex items-center justify-center overflow-x-auto gap-8 no-scrollbar perspective-1000"
          >
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id}
                className="min-w-[400px] h-[500px] bg-aura-void relative flex-shrink-0 origin-center transition-transform hover:z-20 hover:scale-110"
                style={{ 
                  transform: `rotateY(${(idx - 1) * 15}deg) translateZ(-50px)`,
                  transition: 'all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)'
                }}
              >
                <img src={project.image} className="w-full h-full object-cover opacity-60" />
                <div className="absolute bottom-8 left-8">
                   <h5 className="font-unbounded text-3xl font-black">{project.title}</h5>
                   <p className="text-xs text-aura-accent uppercase tracking-widest mt-2">{project.category}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Works;

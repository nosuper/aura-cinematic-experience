
import React from 'react';
import { motion } from 'framer-motion';
import { useMagnetic } from '../hooks/useMagnetic';

const Hero: React.FC = () => {
  const { ref, position, handleMouseLeave } = useMagnetic(0.3);

  return (
    <section className="relative h-screen w-full flex items-center justify-center bg-aura-black overflow-hidden">
      {/* Background Video Mask */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-40 grayscale"
        >
          <source src="https://player.vimeo.com/external/370365110.sd.mp4?s=3465e90df331777d46924f74d9e52c6f14b2d897&profile_id=139&oauth2_token_id=57447761" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-aura-black via-transparent to-aura-black" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.h2 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "circOut" }}
          className="text-xs md:text-sm uppercase tracking-[1em] text-aura-accent mb-8"
        >
          Creative Production Studio
        </motion.h2>
        
        <motion.h1 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "circOut", delay: 0.2 }}
          className="font-unbounded text-5xl md:text-9xl font-black tracking-tighter leading-tight"
        >
          BEYOND PRETTY<br />
          <span className="text-outline text-transparent" style={{ WebkitTextStroke: '1px rgba(237,237,237,0.3)' }}>PIXELS.</span>
        </motion.h1>

        <motion.div 
          ref={ref}
          animate={{ x: position.x, y: position.y }}
          onMouseLeave={handleMouseLeave}
          className="mt-16 inline-block"
        >
          <button className="group relative w-32 h-32 flex items-center justify-center rounded-full border border-aura-white/30 hover:border-aura-accent transition-colors duration-500 cursor-pointer">
            <span className="text-[10px] uppercase tracking-widest group-hover:text-aura-accent transition-colors">Play Reel</span>
            <div className="absolute inset-0 rounded-full border border-aura-accent opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-700" />
            <svg className="absolute -inset-4 w-[calc(100%+32px)] h-[calc(100%+32px)] animate-spin-slow opacity-0 group-hover:opacity-100 transition-opacity duration-500" viewBox="0 0 100 100">
               <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
               <text className="text-[6px] uppercase tracking-widest fill-aura-accent">
                 <textPath xlinkHref="#circlePath">
                   • Watch Showreel • Aura Productions • 2026 Collection • 
                 </textPath>
               </text>
            </svg>
          </button>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <div className="text-[8px] uppercase tracking-[0.5em] text-aura-accent opacity-60">Scroll to Explore</div>
        <div className="w-[1px] h-12 bg-gradient-to-b from-aura-accent to-transparent" />
      </div>
    </section>
  );
};

export default Hero;

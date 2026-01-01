
import React from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-10 pointer-events-none">
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="pointer-events-auto"
      >
        <img
          src="/images/aura-logo.svg"
          alt="AURA"
          className="h-8 w-auto"
        />
      </motion.div>

      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="hidden md:flex space-x-12 pointer-events-auto"
      >
        {['Works', 'Services', 'Lab', 'Contact'].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`}
            className="text-xs uppercase tracking-[0.3em] text-aura-accent/70 hover:text-aura-accent transition-colors duration-300"
          >
            {item}
          </a>
        ))}
      </motion.div>

      <motion.div 
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="pointer-events-auto flex items-center gap-4"
      >
        <button className="group relative px-6 py-2 border border-white/20 rounded-full overflow-hidden transition-all duration-300 hover:border-aura-accent">
          <span className="relative z-10 text-[10px] uppercase tracking-widest group-hover:text-aura-black">Start Project</span>
          <div className="absolute inset-0 bg-aura-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
        </button>
      </motion.div>
    </nav>
  );
};

export default Navbar;

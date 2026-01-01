
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCreativeAdvice } from '../services/geminiService';

const AuraAI: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleConsult = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const advice = await getCreativeAdvice(input);
    setResponse(advice || "");
    setLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-aura-accent rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(248,161,69,0.4)] hover:scale-110 transition-transform"
      >
        <svg className="w-6 h-6 text-aura-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[350px] bg-aura-void border border-white/10 p-6 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-aura-accent" />
            <h4 className="font-unbounded text-sm font-black mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-aura-accent rounded-full animate-pulse" />
              CREATIVE ENGINE
            </h4>
            
            <p className="text-[10px] text-aura-grey uppercase tracking-widest mb-6">Ask for technical direction or production advice.</p>

            <div className="space-y-4">
              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="I need a futuristic music video in HCMC..."
                className="w-full bg-aura-black border border-white/10 p-3 text-sm focus:border-aura-accent outline-none transition-colors h-24 resize-none"
              />
              <button 
                onClick={handleConsult}
                disabled={loading}
                className="w-full py-3 bg-aura-accent text-aura-black font-bold uppercase text-xs tracking-widest disabled:opacity-50"
              >
                {loading ? 'Consulting Stars...' : 'Generate Vision'}
              </button>
            </div>

            {response && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 p-4 bg-aura-black/50 border-l-2 border-aura-accent"
              >
                <p className="text-xs text-aura-white leading-relaxed italic">"{response}"</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AuraAI;
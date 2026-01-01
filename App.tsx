
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Gate from './components/Gate';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Works from './components/Works';
import Services from './components/Services';
import Contact from './components/Contact';
import AuraAI from './components/AuraAI';

const App: React.FC = () => {
  const [hasEntered, setHasEntered] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleEnter = (sound: boolean) => {
    setSoundEnabled(sound);
    setHasEntered(true);
  };

  // Initialize audio when component mounts
  useEffect(() => {
    if (!hasEntered) return;

    // Create audio instance
    const audio = new Audio('/sounds/background-music.wav');
    audio.loop = true;
    audio.volume = 0.15;
    audioRef.current = audio;

    // Play if sound was enabled on entry
    if (soundEnabled) {
      audio.play().catch(err => console.log('Audio play failed:', err));
    }

    // Handle tab visibility
    const handleVisibilityChange = () => {
      if (audioRef.current && soundEnabled) {
        if (document.hidden) {
          audioRef.current.pause();
        } else {
          audioRef.current.play().catch(err => console.log('Play failed:', err));
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [hasEntered]);

  // Handle sound toggle changes
  useEffect(() => {
    if (!audioRef.current) return;

    if (soundEnabled && !document.hidden) {
      audioRef.current.play().catch(err => console.log('Play failed:', err));
    } else {
      audioRef.current.pause();
    }
  }, [soundEnabled]);

  return (
    <div className="min-h-screen selection:bg-aura-accent selection:text-aura-black">
      <AnimatePresence>
        {!hasEntered && <Gate onEnter={handleEnter} />}
      </AnimatePresence>

      <AnimatePresence>
        {hasEntered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            <Navbar />
            <main>
              <Hero />
              <Marquee />
              <Works />
              <Services />
              <Contact />
            </main>
            <AuraAI />

            {/* Global Mute Toggle */}
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="fixed bottom-8 left-8 z-50 text-[10px] uppercase tracking-widest text-aura-grey hover:text-aura-white transition-colors flex items-center gap-2"
            >
              <div className="w-8 h-px bg-current" />
              {soundEnabled ? 'Sound ON' : 'Sound OFF'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;

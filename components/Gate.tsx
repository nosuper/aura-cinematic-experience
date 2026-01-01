import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useMotionValue, useAnimationFrame, useTransform } from 'framer-motion';

interface GateProps {
  onEnter: (sound: boolean) => void;
}

const THICKNESS = 24; // Physical depth of the board
const ROTATION_SPEED = 0.04; // Balanced slow turn for a cinematic feel

const Gate: React.FC<GateProps> = ({ onEnter }) => {
  const [timecode, setTimecode] = useState("00:00:00:00");
  const [currentDate, setCurrentDate] = useState("00 / 00 / 0000");
  const [isReady, setIsReady] = useState(false);
  const [isClapping, setIsClapping] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const rotateX = useMotionValue(10);
  const rotateY = useMotionValue(-15);
  const lastPos = useRef({ x: 0, y: 0 });

  // Infinite zoom and motion blur
  const zoomLevel = useMotionValue(1);
  const motionBlur = useMotionValue(0);
  const isScrolling = useRef(false);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();

    // Update zoom level
    const delta = e.deltaY * 0.001;
    const newZoom = Math.max(0.5, Math.min(3, zoomLevel.get() + delta));
    zoomLevel.set(newZoom);

    // Activate motion blur
    motionBlur.set(Math.abs(delta) * 50);
    isScrolling.current = true;

    // Clear existing timeout
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    // Fade out motion blur after scrolling stops
    scrollTimeout.current = setTimeout(() => {
      isScrolling.current = false;
      motionBlur.set(0);
    }, 150);
  };

  // Slow rotation animation logic
  useAnimationFrame(() => {
    if (!isDragging && !isHovered) {
      rotateY.set(rotateY.get() + ROTATION_SPEED);
    }
  });

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    lastPos.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - lastPos.current.x;
    const deltaY = e.clientY - lastPos.current.y;
    rotateY.set(rotateY.get() + deltaX * 0.4);
    const nextX = rotateX.get() - deltaY * 0.4;
    rotateX.set(Math.min(Math.max(nextX, -65), 65));
    lastPos.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => setIsDragging(false);

  useEffect(() => {
    // Real-time TC
    const tcInterval = setInterval(() => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      const f = String(Math.floor(now.getMilliseconds() / 41)).padStart(2, '0');
      setTimecode(`${h}:${m}:${s}:${f}`);
    }, 41);

    // Set real date
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    setCurrentDate(`${dd} / ${mm} / ${yyyy}`);

    // Entrance readiness
    const readyTimeout = setTimeout(() => setIsReady(true), 1500);

    return () => {
      clearInterval(tcInterval);
      clearTimeout(readyTimeout);
    };
  }, []);

  const handleEntry = (sound: boolean) => {
    if (isClapping) return;
    setIsClapping(true);

    // Play clapper sound effect
    if (sound) {
      const audio = new Audio('/sounds/clapper.wav');
      audio.volume = 0.7;
      audio.play().catch(err => console.log('Audio play failed:', err));
    }

    setTimeout(() => onEnter(sound), 600);
  };

  // Generate fixed star positions once (reduced for performance)
  const stars = useMemo(() => {
    return Array.from({ length: 80 }, (_, i) => ({
      id: i,
      size: 0.8 + Math.random() * 1.8,
      left: Math.random() * 100,
      top: Math.random() * 100
    }));
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95, filter: "blur(20px)" }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center p-4 select-none overflow-hidden"
      style={{ perspective: "3000px" }}
      onWheel={handleWheel}
    >
      {/* Studio Lumio Inspired Cosmic Background */}

      {/* Zoom Container with Motion Blur */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center"
        style={{
          scale: zoomLevel,
          filter: useTransform(motionBlur, [0, 10], ['blur(0px)', 'blur(8px)'])
        }}
      >
        {/* Optimized Blurred Light Nebulae */}
        {/* Nebula 1 */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.08, 0.14, 0.08]
          }}
          transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
          className="absolute pointer-events-none"
          style={{
            width: '140vw',
            height: '140vh',
            background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.1) 0%, transparent 60%)',
            filter: 'blur(120px)',
            left: '20%',
            top: '15%',
            willChange: 'transform, opacity'
          }}
        />

        {/* Nebula 2 */}
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.06, 0.11, 0.06]
          }}
          transition={{ duration: 42, repeat: Infinity, ease: "easeInOut", delay: 5 }}
          className="absolute pointer-events-none"
          style={{
            width: '150vw',
            height: '150vh',
            background: 'radial-gradient(ellipse at center, rgba(220,220,220,0.08) 0%, transparent 65%)',
            filter: 'blur(100px)',
            right: '15%',
            bottom: '20%',
            willChange: 'transform, opacity'
          }}
        />

        {/* Optimized Pulsing Stars (On/Off Breathing) */}
        <motion.div
          className="absolute inset-0 overflow-hidden"
          animate={{
            opacity: [0.2, 1, 0.2]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{ willChange: 'opacity' }}
        >
          {stars.map((star) => (
            <div
              key={`star-${star.id}`}
              className="absolute rounded-full bg-white"
              style={{
                width: `${star.size}px`,
                height: `${star.size}px`,
                left: `${star.left}%`,
                top: `${star.top}%`,
                boxShadow: '0 0 3px rgba(255,255,255,0.9)'
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Optimized Radial Motion Blur */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-5"
        style={{
          opacity: useTransform(motionBlur, [0, 10], [0, 0.4]),
          background: 'radial-gradient(circle at center, transparent 40%, rgba(5,5,5,0.5) 100%)',
          mixBlendMode: 'multiply',
          willChange: 'opacity'
        }}
      />

      {/* Optimized Film Grain */}
      <motion.div
        animate={{
          opacity: [0.2, 0.28, 0.2]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 pointer-events-none z-10 mix-blend-overlay"
        style={{
          backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")',
          backgroundSize: '400px 400px',
          filter: 'contrast(180%) brightness(95%)',
          willChange: 'opacity'
        }}
      />

      {/* Top Engine Status */}
      <div className="absolute top-12 flex flex-col items-center gap-2 pointer-events-none z-20">
        <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-[#f8a145] drop-shadow-[0_0_8px_rgba(248,161,69,0.4)]">Orbital Engine v1.5</span>
        <div className="flex gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#f8a145] animate-pulse" />
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-700 animate-pulse delay-75" />
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-700 animate-pulse delay-150" />
        </div>
      </div>

      <motion.div 
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => { handlePointerUp(); setIsHovered(false); }}
        onMouseEnter={() => setIsHovered(true)}
        style={{ 
          rotateX, rotateY, 
          transformStyle: "preserve-3d",
          width: "100%", maxWidth: "46rem",
          cursor: isDragging ? 'grabbing' : 'grab'
        }}
        className="relative h-[32rem] z-30"
      >
        {/* --- 3D CLAPPER ARM (UPPER PART) --- */}
        <motion.div 
          initial={{ rotate: -25, originX: 0, originY: "100%" }}
          animate={isClapping ? { rotate: 0 } : { rotate: -25 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          style={{ transformStyle: "preserve-3d", height: "5.5rem" }}
          className="absolute top-0 left-0 w-full z-40 cursor-pointer group/arm"
          onClick={(e) => { e.stopPropagation(); handleEntry(true); }}
        >
          {/* Front Face Arm */}
          <div className="absolute inset-0 bg-[#999] border-[4px] border-black flex overflow-hidden z-10 transition-colors group-hover/arm:bg-[#a5a5a5]" style={{ transform: `translateZ(${THICKNESS/2}px)` }}>
            <div className="w-24 bg-black p-2 flex flex-col justify-around">
               <div className="w-5 h-5 bg-[#999] rounded-full" />
               <div className="w-5 h-5 bg-[#999] rounded-full self-end" />
            </div>
            <div className="flex-1 flex">
               {[...Array(6)].map((_, i) => (
                 <div key={i} className={`flex-1 h-full ${i % 2 === 0 ? 'bg-[#999] group-hover/arm:bg-[#a5a5a5]' : 'bg-black'}`} style={{ transform: 'skewX(-35deg) scaleX(1.5)' }} />
               ))}
            </div>
          </div>
          {/* Back Face Arm */}
          <div className="absolute inset-0 bg-black border-[4px] border-black flex overflow-hidden" style={{ transform: `translateZ(${-THICKNESS/2}px) rotateY(180deg)` }}>
            <div className="flex-1 flex items-center justify-center p-4">
               <span className="font-unbounded font-black text-2xl tracking-tighter text-[#f8a145] opacity-20">AURA</span>
            </div>
          </div>
          {/* Depth Walls */}
          <div className="absolute top-0 left-0 w-full bg-neutral-900 border-b border-black" style={{ height: `${THICKNESS}px`, transform: `translateY(-${THICKNESS/2}px) rotateX(90deg)` }} />
          <div className="absolute bottom-0 left-0 w-full bg-neutral-900 border-t border-black" style={{ height: `${THICKNESS}px`, transform: `translateY(${THICKNESS/2}px) rotateX(90deg)` }} />
          <div className="absolute top-0 left-0 h-full bg-black" style={{ width: `${THICKNESS}px`, transform: `translateX(-${THICKNESS/2}px) rotateY(90deg)` }} />
          <div className="absolute top-0 right-0 h-full bg-black" style={{ width: `${THICKNESS}px`, transform: `translateX(${THICKNESS/2}px) rotateY(90deg)` }} />
        </motion.div>

        {/* --- 3D MAIN BODY (LOWER PART) --- */}
        <div style={{ transformStyle: "preserve-3d", transform: "translateY(5.5rem)" }} className="absolute inset-0 h-[28rem]">
          <div className="absolute inset-0 bg-[#999] border-[4px] border-black flex flex-col z-10 overflow-hidden shadow-2xl" style={{ transform: `translateZ(${THICKNESS/2}px)` }}>
            {/* Top Scene/Shot/Take Section */}
            <div className="flex border-b-[3px] border-black h-24">
              {['SCENE', 'SHOT', 'TAKE'].map((label, i) => (
                <div key={label} className={`flex-1 p-2 ${i < 2 ? 'border-r-[3px] border-black' : ''}`}>
                  <div className="flex justify-between items-center px-1 mb-1">
                    <span className="font-black text-[9px] tracking-tight text-[#f8a145]">{label}</span>
                    <div className="flex gap-1">
                      <div className="w-2.5 h-2.5 border border-[#f8a145]/40 rounded-full" />
                      <div className="w-2.5 h-2.5 bg-[#f8a145] rounded-full" />
                      <div className="w-2.5 h-2.5 border border-[#f8a145]/40 rounded-full" />
                    </div>
                  </div>
                  <div className="bg-black rounded-sm h-12 flex items-center justify-center text-[#f8a145] font-led text-3xl">001</div>
                </div>
              ))}
            </div>

            {/* Timecode Section */}
            <div className="border-b-[3px] border-black p-2 flex flex-col">
              <span className="font-black text-[9px] ml-1 mb-1 text-[#f8a145]">TC</span>
              <div className="bg-black rounded-sm h-16 flex items-center justify-center text-[#f8a145] font-led text-4xl tracking-[0.2em] shadow-inner">
                {timecode.split(':').slice(0, 3).join(' : ')}
              </div>
            </div>

            {/* Metadata and Control Compartments */}
            <div className="flex border-b-[3px] border-black h-40">
              {/* Visual Thumbnail */}
              <div className="w-1/3 p-2 border-r-[2px] border-black border-dotted bg-neutral-800/20">
                 <div className="aspect-video bg-black rounded-sm overflow-hidden relative border border-white/5">
                    <img src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover grayscale opacity-70" />
                 </div>
                 <div className="mt-2 space-y-0.5">
                    <p className="text-[7px] font-bold text-[#f8a145]">TRIPOD WIDE 22mm f/5.6 0:06</p>
                    <p className="text-[6px] text-white/40 leading-tight uppercase font-medium">Dialog: Sequence 01 Ready</p>
                 </div>
              </div>
              
              {/* Production Credits - Updated per User Request */}
              <div className="flex-1 p-3 flex flex-col justify-start border-r-[2px] border-black border-dotted">
                 <div className="mb-3">
                    <p className="text-[7px] font-bold text-[#f8a145]/50 uppercase tracking-widest">Production</p>
                    <p className="text-xl font-black font-unbounded leading-none text-[#f8a145]">IGNITE THE AURA</p>
                    <p className="text-[9px] font-bold text-[#f8a145] mt-0.5">WE MAKE YOU SHINE</p>
                 </div>
                 <div className="mb-2">
                    <p className="text-[7px] font-bold text-[#f8a145]/50 uppercase tracking-widest">Director</p>
                    <p className="text-[11px] font-black text-[#f8a145] uppercase tracking-tighter">AURA PRODUCTION</p>
                 </div>
              </div>

              {/* ACTION / SILENT Buttons Compartment */}
              <div className="w-1/4 relative flex flex-col items-center justify-center gap-3 p-3 bg-neutral-900/5">
                 <div className="absolute w-[85%] h-[1px] bg-[#f8a145] opacity-10 pointer-events-none" />
                 <div className="absolute h-[85%] w-[1px] bg-[#f8a145] opacity-10 pointer-events-none" />
                 
                 <AnimatePresence>
                   {isReady && (
                     <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative z-10 flex flex-col gap-3 w-full"
                     >
                       <motion.button 
                          whileHover={{ scale: 1.04, backgroundColor: '#111' }}
                          whileTap={{ scale: 0.96 }}
                          onClick={(e) => { e.stopPropagation(); handleEntry(true); }} 
                          className="bg-black text-[#f8a145] py-2.5 rounded-full font-black text-[9px] uppercase border border-black/20 shadow-xl tracking-[0.15em]"
                       >
                         Action
                       </motion.button>
                       <motion.button 
                          whileHover={{ scale: 1.04, backgroundColor: 'rgba(248,161,69,0.1)' }}
                          whileTap={{ scale: 0.96 }}
                          onClick={(e) => { e.stopPropagation(); handleEntry(false); }} 
                          className="bg-transparent text-[#f8a145] py-2.5 rounded-full font-black text-[9px] uppercase border-[2px] border-[#f8a145]/60 hover:border-[#f8a145] transition-colors tracking-[0.15em] shadow-lg"
                       >
                         Silent
                       </motion.button>
                     </motion.div>
                   )}
                 </AnimatePresence>
              </div>
            </div>

            {/* Bottom Panel (TIME, CUT, DATE) */}
            <div className="flex-1 flex items-center px-4 justify-between bg-[#999] relative">
              {/* TIME Section */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                   <div className="w-3.5 h-3.5 bg-black flex items-center justify-center"><div className="w-1.5 h-1.5 bg-[#f8a145] rotate-45" /></div>
                   <span className="text-[9px] font-black tracking-widest text-[#f8a145]">TIME</span>
                </div>
                <div className="bg-black rounded-sm px-3.5 py-1.5 text-[#f8a145] font-led text-xl border border-black/40 shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]">
                  0:03
                </div>
              </div>

              {/* CUT Section */}
              <div className="flex items-center gap-4">
                 <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black text-[#f8a145] tracking-widest uppercase">Cut</span>
                    <div className="w-3.5 h-3.5 rounded-full border border-black/60 flex items-center justify-center p-0.5"><div className="w-full h-full bg-black/80 rounded-full" /></div>
                 </div>
                 <div className="flex gap-1.5">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-6 h-6 border-[2px] border-black/80 rounded-sm flex items-center justify-center bg-black/10">
                        {i === 2 && <div className="w-2.5 h-2.5 bg-black" />}
                      </div>
                    ))}
                 </div>
              </div>

              {/* DATE Section */}
              <div className="flex items-center gap-3">
                <span className="text-[9px] font-black text-[#f8a145] tracking-widest uppercase">Date</span>
                <div className="bg-black rounded-sm px-4 py-1.5 flex items-center justify-center min-w-[140px] border border-black/40 shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]">
                   <span className="text-[#f8a145] text-xs font-bold font-led tracking-widest leading-none">
                     {currentDate}
                   </span>
                </div>
              </div>
            </div>
          </div>

          {/* Back Face */}
          <div className="absolute inset-0 bg-black border-[4px] border-black rounded-b-xl flex flex-col items-center justify-center" style={{ transform: `translateZ(${-THICKNESS/2}px) rotateY(180deg)` }}>
             <div className="relative flex flex-col items-center w-full px-12">
                <img
                  src="/images/aura-logo.svg"
                  alt="AURA Logo"
                  className="w-full max-w-[280px] h-auto"
                />
                <div className="w-1/2 h-[1px] bg-[#f8a145] mt-6 opacity-20" />
                <span className="text-[9px] font-black uppercase tracking-[1em] mt-8 text-[#f8a145] opacity-40">Beyond Pretty Pixels</span>
             </div>
          </div>

          {/* Enclosing 3D Geometry */}
          <div className="absolute top-0 left-0 w-full bg-neutral-900 border-b border-black" style={{ height: `${THICKNESS}px`, transform: `translateY(-${THICKNESS/2}px) rotateX(90deg)` }} />
          <div className="absolute bottom-0 left-0 w-full bg-neutral-900 border-x-4 border-black rounded-b-xl" style={{ height: `${THICKNESS}px`, transform: `translateY(${THICKNESS/2}px) rotateX(90deg)` }} />
          <div className="absolute top-0 left-0 h-full bg-neutral-950 border-r border-black" style={{ width: `${THICKNESS}px`, transform: `translateX(-${THICKNESS/2}px) rotateY(90deg)` }} />
          <div className="absolute top-0 right-0 h-full bg-neutral-950 border-l border-black" style={{ width: `${THICKNESS}px`, transform: `translateX(${THICKNESS/2}px) rotateY(90deg)` }} />
        </div>
      </motion.div>

      {/* Footer Branding */}
      <div className="absolute bottom-12 pointer-events-none z-20 flex flex-col items-center gap-4">
        <div className="text-[8px] uppercase tracking-[1em] font-black text-[#f8a145] opacity-40">Solid Geometry Production Unit</div>
        <div className="w-36 h-[1px] bg-gradient-to-r from-transparent via-[#f8a145] to-transparent opacity-30" />
      </div>

    </motion.div>
  );
};

export default Gate;

import React, { useState, useEffect } from 'react';

const Contact: React.FC = () => {
  const [hcmcTime, setHcmcTime] = useState("");
  
  useEffect(() => {
    const updateTime = () => {
      const time = new Date().toLocaleTimeString('en-US', { 
        timeZone: 'Asia/Ho_Chi_Minh',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      setHcmcTime(time);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer id="contact" className="bg-aura-void pt-32 pb-12 px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <h2 className="text-aura-accent text-xs uppercase tracking-[0.4em] mb-8">Let's Connect</h2>
          <div className="space-y-8">
            <h3 className="font-unbounded text-5xl md:text-7xl font-black leading-tight">
              START A<br />PROJECT.
            </h3>
            
            <div className="flex items-center gap-6 mt-12">
               <div className="flex flex-col">
                  <span className="text-[10px] text-aura-grey uppercase tracking-widest">Local Time</span>
                  <span className="text-xl font-bold font-unbounded text-aura-accent">HCMC {hcmcTime}</span>
               </div>
               <div className="w-px h-10 bg-white/10" />
               <div className="flex flex-col">
                  <span className="text-[10px] text-aura-grey uppercase tracking-widest">Availability</span>
                  <span className="text-xl font-bold font-unbounded">OPEN</span>
               </div>
            </div>

            <div className="space-y-4 pt-12">
               <p className="text-aura-grey">aura@productions.vn</p>
               <p className="text-aura-grey">+84 000 000 000</p>
               <div className="flex gap-6 pt-4">
                  {['IG', 'VM', 'LI', 'FB'].map(s => (
                    <a key={s} href="#" className="text-xs hover:text-aura-accent transition-colors">{s}</a>
                  ))}
               </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-end">
           <form className="space-y-12">
              <div className="text-2xl md:text-3xl font-light leading-loose text-aura-white/80">
                Hi, my name is <input type="text" placeholder="[name]" className="bg-transparent border-b border-white/20 focus:border-aura-accent outline-none px-2 w-48 transition-colors" /> 
                and I'm looking for a <input type="text" placeholder="[type of project]" className="bg-transparent border-b border-white/20 focus:border-aura-accent outline-none px-2 w-64 transition-colors" /> 
                production. You can reach me at <input type="email" placeholder="[email address]" className="bg-transparent border-b border-white/20 focus:border-aura-accent outline-none px-2 w-64 transition-colors" />.
              </div>
              
              <button className="group relative w-fit px-12 py-5 border border-aura-accent text-aura-accent overflow-hidden">
                <span className="relative z-10 font-bold uppercase tracking-widest group-hover:text-aura-black transition-colors">Send Inquiry</span>
                <div className="absolute inset-0 bg-aura-accent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </button>
           </form>
        </div>
      </div>
      
      <div className="mt-48 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-12">
        <span className="font-unbounded text-xl font-black">AURA</span>
        <span className="text-[10px] text-aura-grey tracking-[0.5em] uppercase">© 2026 Aura Productions. All rights reserved.</span>
        <span className="text-[10px] text-aura-grey tracking-[0.5em] uppercase">Built by Studio Lumio</span>
      </div>
    </footer>
  );
};

export default Contact;

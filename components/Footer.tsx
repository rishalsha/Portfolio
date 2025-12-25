
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-20 py-12 border-t border-slate-900 bg-black/50 backdrop-blur-md">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center gap-8 mb-8">
            <a 
              href="https://github.com/rishalsha" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-orbitron text-xs tracking-widest text-slate-500 hover:text-cyan-400 transition-all hover:scale-110 px-2 py-1"
            >
              GH
            </a>
            <a 
              href="https://linkedin.com/in/muhammad-rishal" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-orbitron text-xs tracking-widest text-slate-500 hover:text-cyan-400 transition-all hover:scale-110 px-2 py-1"
            >
              LI
            </a>
            <a 
              href="https://instagram.com/rish.al___" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-orbitron text-xs tracking-widest text-slate-500 hover:text-cyan-400 transition-all hover:scale-110 px-2 py-1"
            >
              IG
            </a>
        </div>
        <p className="font-mono text-[10px] text-slate-600 tracking-[0.2em] mb-4 uppercase">
          DESIGNED_BY: RISHAL_P // OPERATIONAL_2025
        </p>
        <p className="font-orbitron text-[8px] text-cyan-500/30 uppercase tracking-[0.1em]">
          © 2025 MUHAMMAD RISHAL P - ALL SYSTEMS OPERATIONAL
        </p>
      </div>
    </footer>
  );
};

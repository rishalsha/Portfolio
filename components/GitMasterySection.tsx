
import React from 'react';
import { motion } from 'framer-motion';
import { GIT_MASTERY } from '../constants';

export const GitMasterySection: React.FC = () => {
  return (
    <section id="git" className="py-24 relative overflow-hidden bg-black/20">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col items-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black font-orbitron text-center text-white"
          >
            GIT_COMMAND_MASTERY
          </motion.h2>
          <div className="w-24 h-1 bg-red-500 mt-4 shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {GIT_MASTERY.map((git, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-slate-900/60 border border-red-500/20 p-6 rounded-lg font-mono group hover:border-red-500/50 transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 rounded-full bg-red-500 group-hover:animate-ping" />
                <span className="text-red-400 font-bold">$ {git.command}</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                {git.description}
              </p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 p-6 bg-black/40 border border-slate-800 rounded-xl">
           <div className="text-[10px] text-slate-500 mb-4 uppercase tracking-[0.3em]">Version_Control_Expertise</div>
           <div className="flex flex-wrap gap-4 text-xs font-mono">
              <span className="text-green-500 px-3 py-1 bg-green-500/10 rounded">CONFLICT_RESOLUTION</span>
              <span className="text-blue-500 px-3 py-1 bg-blue-500/10 rounded">DETACHED_HEAD_RECOVERY</span>
              <span className="text-purple-500 px-3 py-1 bg-purple-500/10 rounded">UPSTREAM_SYNC</span>
              <span className="text-yellow-500 px-3 py-1 bg-yellow-500/10 rounded">SQUASH_MERGE</span>
           </div>
        </div>
      </div>
    </section>
  );
};

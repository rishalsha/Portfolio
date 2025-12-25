
import React from 'react';
import { motion } from 'framer-motion';
import { GIT_MASTERY, DEPLOYMENT_LOGS } from '../constants';

export const DevOpsSection: React.FC = () => {
  return (
    <section id="devops" className="py-24 relative overflow-hidden bg-[#030014]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col items-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black font-orbitron text-center text-white"
          >
            INFRASTRUCTURE_&_DEVOPS
          </motion.h2>
          <div className="w-24 h-1 bg-blue-600 mt-4 shadow-[0_0_15px_rgba(37,99,235,0.8)]" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Advanced Commands */}
          <div className="space-y-6">
            <h3 className="font-orbitron text-sm font-bold text-slate-500 mb-6 uppercase tracking-widest">Mastery_Commands:</h3>
            {GIT_MASTERY.map((git, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-900/40 border border-slate-800 p-5 rounded-lg font-mono group hover:border-blue-500/50 transition-all"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover:animate-ping" />
                  <span className="text-blue-400 font-bold">$ {git.command}</span>
                </div>
                <p className="text-slate-500 text-xs">
                  {git.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Deployment Logs */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 font-mono text-[8px] text-blue-500/30">DOCKER_CONTAINER_REGISTRY</div>
             <h3 className="font-orbitron text-sm font-bold text-slate-500 mb-8 uppercase tracking-widest">Active_Registry_Logs:</h3>
             
             <div className="space-y-6">
                {DEPLOYMENT_LOGS.map((log, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center justify-between border-b border-slate-800/50 pb-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-blue-500/10 rounded-md border border-blue-500/20">
                         <span className="font-mono text-[10px] text-blue-400">{log.platform}</span>
                      </div>
                      <div>
                        <div className="font-orbitron text-xs text-white">{log.task}</div>
                        <div className="font-mono text-[8px] text-slate-500 uppercase tracking-tighter">Diagnostic_ID: 0x{Math.floor(Math.random() * 1000).toString(16)}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                       <span className="font-mono text-[10px] text-green-500">{log.status}</span>
                    </div>
                  </motion.div>
                ))}
             </div>

             <div className="mt-10 p-4 bg-blue-500/5 border border-blue-500/10 rounded-lg">
                <div className="font-mono text-[10px] text-blue-400 leading-relaxed">
                   <span className="font-bold">[STABLE]</span> Dockerized microservices using multi-stage builds. Successfully navigated Netlify access issues and Git detached HEAD recovery states. Systems at 100% capacity.
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

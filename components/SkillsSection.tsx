
import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';

export const SkillsSection: React.FC = () => {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col items-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black font-orbitron text-center text-white"
          >
            CORE_CAPABILITIES
          </motion.h2>
          <div className="w-24 h-1 bg-cyan-500 mt-4 shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-slate-900/40 border ${cat === 'Backend' ? 'border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.1)]' : 'border-slate-800'} p-8 rounded-xl backdrop-blur-sm relative overflow-hidden group`}
            >
              {/* Specialized visual for Backend category */}
              {cat === 'Backend' && (
                <div className="absolute inset-0 pointer-events-none opacity-20">
                   <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 animate-pulse" />
                   <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-500 animate-pulse delay-75" />
                </div>
              )}

              <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-cyan-500/20 group-hover:text-cyan-500/50 transition-colors">
                MOD_{cat.toUpperCase()}
              </div>
              <h3 className="font-orbitron text-xl font-bold mb-6 text-cyan-400">{cat}</h3>
              <div className="space-y-6">
                {SKILLS.filter(s => s.category === cat).map(skill => (
                  <div key={skill.name} className="relative">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-mono text-sm text-slate-300 group-hover:text-white transition-colors">{skill.name}</span>
                      <span className="font-mono text-xs text-cyan-500">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className={`h-full bg-gradient-to-r ${cat === 'Backend' ? 'from-cyan-400 to-blue-600' : (idx % 2 === 0 ? 'from-cyan-500 to-blue-500' : 'from-purple-500 to-pink-500')}`}
                      />
                    </div>
                    {/* Key Backend Skills highlighting */}
                    {(skill.name.includes('PostgreSQL') || skill.name.includes('MongoDB') || skill.name.includes('MySQL') || skill.name.includes('SQLite') || skill.name.includes('Spring Boot')) && (
                      <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-1 bg-cyan-500 rounded-full shadow-[0_0_5px_#00f3ff]" />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

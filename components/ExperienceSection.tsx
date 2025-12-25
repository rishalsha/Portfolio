
import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCES } from '../constants';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-black/30">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex flex-col items-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black font-orbitron text-center text-white"
          >
            OPERATIONAL_LOG
          </motion.h2>
          <div className="w-24 h-1 bg-purple-500 mt-4 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
        </div>

        <div className="relative border-l border-slate-800 ml-4 md:ml-0 md:left-1/2">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className={`relative mb-12 md:w-1/2 ${idx % 2 === 0 ? 'md:pr-12 md:text-right md:ml-[-50%]' : 'md:pl-12 md:ml-0'}`}
            >
              {/* Timeline dot */}
              <div className="absolute left-[-1px] md:left-auto md:right-[-9px] md:group-odd:right-auto md:group-odd:left-[-9px] top-0">
                <div className="w-4 h-4 rounded-full bg-cyan-500 border-4 border-[#030014] translate-x-[-50%] md:translate-x-[50%]" />
              </div>

              <div className="bg-slate-900/40 p-6 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-colors backdrop-blur-sm shadow-xl">
                <span className="font-mono text-cyan-400 text-xs font-bold mb-2 inline-block">
                  {exp.period}
                </span>
                <h3 className="font-orbitron text-xl font-black text-white">{exp.role}</h3>
                <h4 className="font-mono text-sm text-purple-400 mb-4">{exp.company} — {exp.location}</h4>
                <ul className="text-sm text-slate-400 space-y-2 list-none">
                  {exp.description.map((desc, i) => (
                    <li key={i} className="relative pl-4 before:content-['>'] before:absolute before:left-0 before:text-cyan-500/50">
                      {desc}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

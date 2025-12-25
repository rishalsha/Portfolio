
import React from 'react';
import { motion } from 'framer-motion';

export const EducationSection: React.FC = () => {
  const education = [
    {
      institution: "Government Engineering College, Kannur",
      degree: "B.Tech – Computer Science and Engineering",
      period: "2024 – Present",
      details: "In-depth study of Data Structures, OOP, DBMS, Operating Systems, and Network Architecture.",
      highlights: ["CPU Scheduling Research", "Disk Algorithm Implementation", "Network Topology Assignments"]
    },
    {
      institution: "E.K. Nayanar Memorial Model Polytechnic College",
      degree: "Diploma – Electronics and Communication Engineering",
      period: "2020 – 2023",
      details: "CGPA: 8.77. Focused on hardware-software integration, circuit design, and embedded systems.",
      highlights: ["Electronics Fundamentals", "Embedded Systems", "Circuit Debugging", "Low-Level C"]
    }
  ];

  return (
    <section id="education" className="py-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col items-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black font-orbitron text-center text-white"
          >
            ACADEMIC_ARCHIVES
          </motion.h2>
          <div className="w-24 h-1 bg-cyan-500 mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="group relative"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl opacity-10 group-hover:opacity-60 transition duration-500 blur" />
              <div className="relative bg-[#05011a] p-8 rounded-2xl h-full border border-slate-800 flex flex-col">
                <span className="font-mono text-cyan-400 text-xs mb-2 block tracking-widest">{edu.period}</span>
                <h3 className="font-orbitron text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                <h4 className="font-mono text-slate-400 text-sm mb-4 uppercase tracking-wider">{edu.institution}</h4>
                <p className="text-slate-500 text-sm mb-6 flex-grow">{edu.details}</p>
                
                <div className="space-y-2 pt-4 border-t border-slate-800/50">
                  {edu.highlights.map(h => (
                    <div key={h} className="flex items-center gap-2 font-mono text-[10px] text-cyan-500/80">
                      <span className="w-1 h-1 bg-cyan-500 rounded-full" /> {h}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

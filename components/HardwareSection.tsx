
import React from 'react';
import { motion } from 'framer-motion';

export const HardwareSection: React.FC = () => {
  const specs = [
    { label: "ELECTRONIC_DESIGN", value: "PCB Layout & Advanced Circuit Schematics" },
    { label: "MEMORY_ENGINEERING", value: "Mixed-RAM Dual-Channel Optimization (XMP)" },
    { label: "LOW_LEVEL_PROTO", value: "Embedded Systems & IoT Hardware Integration" },
    { label: "DIAGNOSTIC_CORE", value: "UEFI BIOS Flashback & Disk-Level Data Recovery" }
  ];

  return (
    <section id="hardware" className="py-24 bg-black/10 relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col items-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black font-orbitron text-center text-white"
          >
            SYSTEMS_LAB_v2
          </motion.h2>
          <div className="w-24 h-1 bg-cyan-500 mt-4 shadow-[0_0_15px_rgba(6,182,212,0.8)]" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            {specs.map((spec, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 bg-slate-900/30 border-l-4 border-cyan-500 rounded-r-xl group hover:bg-cyan-500/5 transition-all"
              >
                <div className="font-mono text-[10px] text-cyan-500/60 mb-1 tracking-widest uppercase">{spec.label}</div>
                <div className="font-orbitron text-lg text-white font-bold group-hover:text-cyan-400 transition-colors">{spec.value}</div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative bg-slate-900/40 rounded-3xl border border-slate-800 p-8 overflow-hidden group shadow-2xl"
          >
             {/* Decorative circuit lines */}
             <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #00f3ff 1px, transparent 0)', backgroundSize: '24px 24px' }} />
             
             <div className="relative font-mono text-xs text-green-500/90 space-y-3 z-10">
                <div className="flex justify-between border-b border-slate-800 pb-2"><span>[ID] PCB_DESIGN:</span> <span className="text-white">VALIDATED (Altium/KiCad)</span></div>
                <div className="flex justify-between border-b border-slate-800 pb-2"><span>[ID] CIRCUIT_ANALYSIS:</span> <span className="text-white">ACTIVE (AC/DC Logic)</span></div>
                <div className="flex justify-between border-b border-slate-800 pb-2"><span>[ID] EMBEDDED_SYS:</span> <span className="text-white">IoT_ENABLED (ESP32/AVR)</span></div>
                <div className="mt-6 pt-6">
                   <div className="text-cyan-400 font-bold uppercase mb-4 text-sm tracking-wider underline">Hardware_Diagnostic_Capabilities:</div>
                   <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-400">
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />PC Hardware Troubleshooting</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />Advanced RAM Configuration</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />BIOS Flashback Protocols</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />RAW Data Disk Recovery</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />VRAM/GPU Optimization</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />Power Supply Management</li>
                   </ul>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

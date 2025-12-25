
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const ContactSection: React.FC = () => {
  const [terminalState, setTerminalState] = useState<'open' | 'minimized' | 'closed'>('open');
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopyFeedback(type);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  const resetTerminal = () => {
    setTerminalState('closed');
    setTimeout(() => setTerminalState('open'), 100);
  };

  if (terminalState === 'closed') {
    return (
      <div className="py-12 flex justify-center">
        <button 
          onClick={() => setTerminalState('open')}
          className="px-6 py-2 border border-cyan-500/30 text-cyan-500 font-orbitron text-xs hover:bg-cyan-500/10 rounded transition-all"
        >
          RESTORE_UPLINK
        </button>
      </div>
    );
  }

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          layout
          className="bg-slate-900/60 border border-cyan-500/30 rounded-2xl overflow-hidden backdrop-blur-xl transition-all shadow-2xl shadow-cyan-500/5"
        >
          <div className="bg-slate-800/80 px-4 py-3 flex items-center justify-between">
            <div className="flex gap-2">
              <button onClick={() => setTerminalState('closed')} className="w-3 h-3 rounded-full bg-red-500/50 hover:bg-red-500 transition-colors" />
              <button onClick={() => setTerminalState(terminalState === 'minimized' ? 'open' : 'minimized')} className="w-3 h-3 rounded-full bg-yellow-500/50 hover:bg-yellow-500 transition-colors" />
              <button onClick={resetTerminal} className="w-3 h-3 rounded-full bg-green-500/50 hover:bg-green-500 transition-colors" />
            </div>
            <div className="font-mono text-[10px] text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              RISHAL_CORE_SHELL.exe
            </div>
          </div>

          <AnimatePresence>
            {terminalState === 'open' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="p-8 md:p-12 overflow-hidden"
              >
                <div className="grid md:grid-cols-2 gap-12 mt-4">
                  <div className="space-y-6">
                    <div className="group relative">
                      <h4 className="font-mono text-xs text-cyan-500 mb-1">PRIMARY_MAIL:</h4>
                      <div className="flex items-center gap-3">
                        <a href="mailto:rishal.p.786@gmail.com" className="text-lg md:text-xl font-orbitron text-white hover:text-cyan-400 transition-colors truncate">
                          rishal.p.786@gmail.com
                        </a>
                        <button onClick={() => copyToClipboard('rishal.p.786@gmail.com', 'email')} className="p-1 text-slate-500 hover:text-cyan-400 transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" /></svg>
                        </button>
                      </div>
                      {copyFeedback === 'email' && <span className="absolute -bottom-5 left-0 text-[10px] text-green-500 font-mono">COPIED_TO_CLIPBOARD</span>}
                    </div>

                    <div className="group">
                      <h4 className="font-mono text-xs text-purple-500 mb-1">INSTA_FEED:</h4>
                      <a href="https://instagram.com/rish.al___" target="_blank" rel="noopener noreferrer" className="text-lg md:text-xl font-orbitron text-white hover:text-purple-400 transition-colors">@rish.al___</a>
                    </div>

                    <div className="group">
                      <h4 className="font-mono text-xs text-cyan-500 mb-1">SECURE_VOICE:</h4>
                      <a href="tel:+918138058739" className="text-lg md:text-xl font-orbitron text-white">+91 8138058739</a>
                    </div>
                  </div>

                  <div className="bg-black/40 p-6 rounded-xl border border-slate-800 font-mono text-xs text-green-500/80 overflow-y-auto max-h-[300px]">
                    <div className="mb-2">$ whoami</div>
                    <div className="text-white/60 mb-2">&gt; Rishal | CSE @ GEC Kannur | Systems Engineer</div>
                    <div className="mb-2">$ system --check</div>
                    <div className="text-white/40 mb-2">
                       [OK] BIOS_LEGACY_PROTOCOL <br />
                       [OK] RAM_DUAL_CHANNEL_OPT <br />
                       [OK] GIT_BRANCH_STABILITY <br />
                       [OK] DISK_RECOVERY_PROTOCOL
                    </div>
                    <div className="mb-2">$ get social</div>
                    <div className="text-cyan-500 animate-pulse">&gt; Fetching social uplinks...</div>
                    <div className="mt-4 animate-pulse">_</div>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-6 md:gap-10 mt-16 border-t border-slate-800 pt-10">
                  <a href="https://github.com/rishalsha" target="_blank" rel="noopener noreferrer" className="font-orbitron font-bold text-slate-400 hover:text-white transition-all uppercase tracking-widest text-xs border-b border-transparent hover:border-white">GitHub</a>
                  <a href="https://linkedin.com/in/muhammad-rishal" target="_blank" rel="noopener noreferrer" className="font-orbitron font-bold text-slate-400 hover:text-white transition-all uppercase tracking-widest text-xs border-b border-transparent hover:border-white">LinkedIn</a>
                  <a href="https://instagram.com/rish.al___" target="_blank" rel="noopener noreferrer" className="font-orbitron font-bold text-slate-400 hover:text-white transition-all uppercase tracking-widest text-xs border-b border-transparent hover:border-white">Instagram</a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

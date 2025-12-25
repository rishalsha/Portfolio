import React, { useState } from "react";
import { motion } from "framer-motion";

export const Hero: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownloadResume = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const link = document.createElement("a");
      link.href = "/resume.pdf";
      link.download = "resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setIsGenerating(false);
    }, 1200);
  };

  const scrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("projects");
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden">
      {/* Grid Pattern Background */}
      <div
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,243,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,243,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container mx-auto max-w-6xl relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-wrap gap-2 mb-4 justify-center md:justify-start">
              <span className="font-mono text-cyan-400 tracking-widest text-[10px] font-bold bg-cyan-500/10 px-3 py-1 border border-cyan-500/20 rounded-md uppercase">
                [SYSTEM_ONLINE]
              </span>
              <span className="font-mono text-purple-400 tracking-widest text-[10px] font-bold bg-purple-500/10 px-3 py-1 border border-purple-500/20 rounded-md uppercase">
                PREFERRED_ID: RISHAL
              </span>
            </div>

            <h1 className="text-5xl md:text-8xl font-black font-orbitron text-white leading-tight">
              MUHAMMAD <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-gradient-x uppercase">
                RISHAL P
              </span>
            </h1>
            <p className="mt-6 text-xl text-slate-400 font-light max-w-2xl leading-relaxed">
              Systems & Software Engineer bridging the gap between{" "}
              <span className="text-cyan-400 font-medium">
                low-level hardware
              </span>{" "}
              and{" "}
              <span className="text-purple-400 font-medium">
                high-level backend architecture
              </span>
              . Specialized in CSE & ECE integration.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-wrap gap-4 mt-10 justify-center md:justify-start"
          >
            <a
              href="#projects"
              onClick={scrollToProjects}
              className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold font-orbitron rounded-sm transition-all shadow-[0_0_20px_rgba(6,182,212,0.5)] transform hover:scale-105 active:scale-95 uppercase"
            >
              PROJECT_LOGS
            </a>
            <button
              onClick={handleDownloadResume}
              disabled={isGenerating}
              className="px-8 py-4 border border-cyan-500/50 hover:border-cyan-400 text-cyan-400 font-bold font-orbitron rounded-sm transition-all bg-transparent hover:bg-cyan-500/10 transform hover:scale-105 active:scale-95 flex items-center gap-2 uppercase min-w-[200px] justify-center"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                  COMPILING_CV...
                </>
              ) : (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  DOWNLOAD_RESUME
                </>
              )}
            </button>
          </motion.div>
        </div>

        <motion.div
          className="flex-1 relative hidden lg:block"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="relative w-full aspect-square max-w-md mx-auto">
            {/* Visual HUD overlay */}
            <div className="absolute -top-10 -right-10 p-4 bg-slate-900/80 border border-cyan-500/30 rounded-lg backdrop-blur-md z-20 font-mono text-[10px] space-y-1">
              <div className="text-cyan-500">CORE_CHECK: PASS</div>
              <div className="text-slate-500">RAM: DUAL_CHANNEL_MOD</div>
              <div className="text-slate-500">BIOS: UEFI_FLASH_OK</div>
              <div className="text-green-500 animate-pulse">
                GIT: HEAD_STABLE
              </div>
            </div>

            <div className="absolute inset-0 border-2 border-cyan-500/20 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-4 border-2 border-dashed border-purple-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-full opacity-20 blur-3xl animate-pulse" />
              <div className="relative z-10 w-full h-full flex items-center justify-center">
                <span className="font-orbitron text-[120px] text-white/5 select-none pointer-events-none">
                  MRP
                </span>
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-cyan-400"
                    animate={{
                      x: [0, Math.sin(i) * 160, 0],
                      y: [0, Math.cos(i) * 160, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 4 + i,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="text-[10px] font-mono text-cyan-500/50 uppercase tracking-[0.3em]">
          INIT_SCROLL
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-500 to-transparent" />
      </motion.div>
    </section>
  );
};


import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'EDU', href: '#education' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'DEVOPS', href: '#devops' },
    { label: 'LAB', href: '#hardware' },
    { label: 'EXP', href: '#experience' },
    { label: 'MODULES', href: '#projects' },
    { label: 'CONTACT', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || isMenuOpen ? 'py-4 bg-[#030014]/90 backdrop-blur-lg border-b border-cyan-500/20' : 'py-8 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.a 
          href="#"
          onClick={(e) => handleNavClick(e, '#')}
          className="font-orbitron text-2xl font-black text-white tracking-tighter"
        >
          RISHAL<span className="text-cyan-500">.</span>P
        </motion.a>

        <div className="hidden lg:flex gap-6">
          {navItems.map((item, idx) => (
            <motion.a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="font-orbitron text-[10px] font-bold text-slate-400 hover:text-cyan-400 transition-colors tracking-[0.2em] relative group uppercase"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-cyan-400 transition-all group-hover:w-full" />
            </motion.a>
          ))}
        </div>

        <button className="lg:hidden z-[60] p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <div className={`w-6 h-0.5 bg-cyan-500 mb-1.5 transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-6 h-0.5 bg-cyan-500 mb-1.5 transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-cyan-500 transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-[#030014] z-50 flex flex-col items-center justify-center gap-6">
              {navItems.map((item) => (
                <a key={item.label} href={item.href} onClick={(e) => handleNavClick(e, item.href)} className="font-orbitron text-2xl text-white hover:text-cyan-400 transition-colors uppercase">
                  {item.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

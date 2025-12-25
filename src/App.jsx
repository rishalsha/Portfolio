import React, { Suspense } from 'react';
import Background3D from './components/Background3D';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <Suspense fallback={null}>
        <Background3D />
      </Suspense>

      <main style={{ position: 'relative', zIndex: 1, overflowX: 'hidden' }}>
        <nav style={{ position: 'fixed', top: 0, left: 0, width: '100%', padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 100, background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)', backdropFilter: 'blur(2px)' }}>
          <div style={{ fontFamily: 'Orbitron', fontWeight: 'bold', fontSize: '1.5rem', color: 'var(--neon-cyan)' }}>RISHAL</div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#home" style={{ color: 'white', fontSize: '0.9rem', textTransform: 'uppercase' }}>Home</a>
            <a href="#about" style={{ color: 'white', fontSize: '0.9rem', textTransform: 'uppercase' }}>About</a>
            <a href="#projects" style={{ color: 'white', fontSize: '0.9rem', textTransform: 'uppercase' }}>Work</a>
            <a href="#contact" style={{ color: 'white', fontSize: '0.9rem', textTransform: 'uppercase' }}>Contact</a>
          </div>
        </nav>

        <Hero />
        <About />
        <Projects />
        <Contact />

        <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-dim)', borderTop: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.8)' }}>
          <p>&copy; {new Date().getFullYear()} Rishal. All systems nominal.</p>
        </footer>
      </main>
    </>
  );
}

export default App;

import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section id="home" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center' }}>
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
            >
                <h1 className="neon-text-cyan" style={{ fontSize: 'clamp(3rem, 10vw, 6rem)', margin: 0 }}>
                    RISHAL
                </h1>
            </motion.div>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
            >
                <h2 style={{ fontSize: 'clamp(1rem, 3vw, 1.5rem)', color: 'var(--text-main)', letterSpacing: '0.5em', marginTop: '1rem' }}>
                    FULL STACK & SYSTEMS ENGINEER
                </h2>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                style={{ marginTop: '3rem' }}
            >
                <a href="#projects" className="glass-panel" style={{ padding: '1rem 2rem', fontSize: '1.2rem', color: 'var(--neon-pink)', transition: '0.3s', cursor: 'pointer', display: 'inline-block' }}>
                    EXPLORE WORK
                </a>
            </motion.div>
        </section>
    );
}

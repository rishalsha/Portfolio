import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <section id="contact" style={{ padding: '4rem 2rem', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <h2 className="neon-text-cyan" style={{ marginBottom: '3rem', fontSize: '2.5rem' }}>INITIATE CONTACT</h2>
            <motion.div
                className="glass-panel"
                style={{ padding: '3rem', width: '100%', maxWidth: '600px' }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
            >
                <div style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--text-dim)' }}>
                    <p style={{ marginBottom: '0.5rem' }}>Transmission Coordinates:</p>
                    <p style={{ color: 'white', marginBottom: '0.25rem' }}>Kannur, Kerala, India</p>
                    <p style={{ color: 'var(--neon-cyan)', marginBottom: '1rem', cursor: 'pointer' }}>
                        <a href="mailto:rishal.p.786@gmail.com">rishal.p.786@gmail.com</a>
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1.5rem' }}>
                        <a href="https://github.com/rishalsha" target="_blank" style={{ color: 'var(--text-main)', fontSize: '1.5rem', transition: 'color 0.3s' }} className="hover-neon">GitHub</a>
                        <a href="https://linkedin.com/in/muhammad-rishal" target="_blank" style={{ color: 'var(--text-main)', fontSize: '1.5rem', transition: 'color 0.3s' }} className="hover-neon">LinkedIn</a>
                    </div>
                </div>

                <div style={{ width: '100%', height: '1px', background: 'var(--glass-border)', margin: '2rem 0' }}></div>

                <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
                    <input type="text" placeholder="IDENTITY (NAME)" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', padding: '1rem', color: 'white', borderRadius: '4px', outline: 'none', fontFamily: 'Orbitron, sans-serif' }} />
                    <input type="email" placeholder="FREQUENCY (EMAIL)" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', padding: '1rem', color: 'white', borderRadius: '4px', outline: 'none', fontFamily: 'Orbitron, sans-serif' }} />
                    <textarea placeholder="DATA PACKET (MESSAGE)" rows="5" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', padding: '1rem', color: 'white', borderRadius: '4px', outline: 'none', fontFamily: 'Inter, sans-serif' }}></textarea>

                    <motion.button
                        whileHover={{ scale: 1.02, backgroundColor: 'var(--neon-cyan)', color: '#000', boxShadow: '0 0 20px var(--neon-cyan)' }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        style={{
                            padding: '1rem',
                            marginTop: '1rem',
                            background: 'transparent',
                            border: '1px solid var(--neon-cyan)',
                            color: 'var(--neon-cyan)',
                            textTransform: 'uppercase',
                            letterSpacing: '2px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            fontFamily: 'Orbitron, sans-serif'
                        }}>
                        TRANSMIT
                    </motion.button>
                </form>
            </motion.div>
        </section>
    );
}

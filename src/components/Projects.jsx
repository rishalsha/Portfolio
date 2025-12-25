import React from 'react';
import { motion } from 'framer-motion';

const projects = [
    {
        id: 1,
        title: 'Smart Home - Habitat',
        desc: 'IoT-based automation system using ESP32 & Tasmota. Includes a Flutter app for local & remote control via Alexa/Google Assistant.',
        tags: ['Flutter', 'ESP32', 'Tasmota', 'IoT']
    },
    {
        id: 2,
        title: 'Rumbly',
        desc: 'NASM code execution platform with a secure sandboxed backend built in Node.js and TypeScript.',
        tags: ['Node.js', 'TypeScript', 'NASM', 'Systems']
    },
    {
        id: 3,
        title: 'RFID Attendance',
        desc: 'Automated identity validation system using RFID technology to digitize attendance records.',
        tags: ['Embedded', 'C++', 'IoT', 'Hardware']
    },
    {
        id: 4,
        title: 'Smart Car Parking',
        desc: 'Sensor-based parking management system for real-time slot monitoring and space optimization.',
        tags: ['IoT', 'Sensors', 'Automation']
    }
];

const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.2,
            duration: 0.6,
            ease: "easeOut"
        }
    })
};

export default function Projects() {
    return (
        <section id="projects" style={{ padding: '4rem 2rem', minHeight: '100vh' }}>
            <motion.h2
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="neon-text-pink"
                style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}
            >
                PROJECTS
            </motion.h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
                {projects.map((project, i) => (
                    <motion.div
                        key={project.id}
                        custom={i}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={cardVariants}
                        whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(188, 19, 254, 0.5)' }}
                        className="glass-panel"
                        style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
                    >
                        <h3 style={{ fontSize: '1.5rem', color: 'var(--neon-cyan)' }}>{project.title}</h3>
                        <p style={{ color: 'var(--text-dim)', lineHeight: '1.6' }}>{project.desc}</p>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: 'auto' }}>
                            {project.tags.map(tag => (
                                <span key={tag} style={{ fontSize: '0.8rem', padding: '0.2rem 0.6rem', border: '1px solid var(--neon-purple)', borderRadius: '12px', color: 'var(--text-main)' }}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                        {project.title === 'Smart Home - Habitat' && (
                            <a href="https://github.com/rishalsha/Habitat" target="_blank" rel="noopener noreferrer" style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--neon-pink)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                View on GitHub &rarr;
                            </a>
                        )}
                        {project.title === 'Rumbly' && (
                            <a href="https://github.com/IamShaDoW666/rumbly" target="_blank" rel="noopener noreferrer" style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--neon-pink)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                View on GitHub &rarr;
                            </a>
                        )}
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

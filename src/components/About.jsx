import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
    const experiences = [
        {
            role: "Software Development Intern",
            company: "Infosys Springboard",
            period: "2025 – Present",
            desc: "Developing Resume Analysis & Job Recommendation AI using Python, Streamlit, and LangChain."
        },
        {
            role: "Network Supervisor",
            company: "KELTRON",
            period: "2023",
            desc: "Managed IT/Network operations for Gov. of Kerala treasuries. Coordinated DSC security implementations."
        },
        {
            role: "Production Technician",
            company: "SFO Technologies",
            period: "2023",
            desc: "Wire harnessing assembly and quality control for mission-critical electronic systems."
        }
    ];

    const education = [
        {
            degree: "B.Tech - Computer Science",
            school: "Govt Engineering College, Kannur",
            period: "2024 – Present"
        },
        {
            degree: "Diploma - Electronics & Comm.",
            school: "Model Polytechnic College",
            period: "2020 – 2023"
        }
    ];

    return (
        <section id="about" style={{ padding: '4rem 2rem', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ maxWidth: '1000px', width: '100%' }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass-panel"
                    style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}
                >
                    {/* Decorative element */}
                    <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.03), transparent)', transform: 'rotate(45deg)', animation: 'shine 10s infinite linear' }} />

                    <h2 className="neon-text-purple" style={{ marginBottom: '2rem', textAlign: 'center' }}>ABOUT ME</h2>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-main)', marginBottom: '3rem', textAlign: 'center', maxWidth: '800px', marginInline: 'auto' }}>
                        Computer Science undergraduate with a unique background in Electronics and Systems.
                        I bridge the gap between low-level hardware control and modern high-level software architectures.
                        Passionate about **IoT**, **Systems Programming**, and **Secure Backend Engineering**.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', marginTop: '3rem' }}>

                        {/* Experience Column */}
                        <div>
                            <h3 style={{ color: 'var(--neon-cyan)', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>EXPERIENCE</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                {experiences.map((exp, i) => (
                                    <div key={i}>
                                        <h4 style={{ fontSize: '1.1rem', color: 'white' }}>{exp.role}</h4>
                                        <p style={{ color: 'var(--neon-pink)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>{exp.company}</p>
                                        <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem', fontStyle: 'italic', marginBottom: '0.5rem' }}>{exp.period}</p>
                                        <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>{exp.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Education & Skills Column */}
                        <div>
                            <h3 style={{ color: 'var(--neon-cyan)', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>EDUCATION</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
                                {education.map((edu, i) => (
                                    <div key={i}>
                                        <h4 style={{ fontSize: '1.1rem', color: 'white' }}>{edu.degree}</h4>
                                        <p style={{ color: 'var(--neon-pink)', fontSize: '0.9rem' }}>{edu.school}</p>
                                        <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem', fontStyle: 'italic' }}>{edu.period}</p>
                                    </div>
                                ))}
                            </div>

                            <h3 style={{ color: 'var(--neon-cyan)', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>TECH ARSENAL</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                                {['Python', 'C', 'Java', 'JavaScript', 'Node.js', 'React', 'Flutter', 'Docker', 'Linux', 'SQL', 'IoT', 'NASM'].map(skill => (
                                    <span key={skill} style={{
                                        background: 'rgba(0, 243, 255, 0.1)',
                                        border: '1px solid var(--neon-cyan)',
                                        padding: '0.4rem 0.8rem',
                                        borderRadius: '4px',
                                        fontSize: '0.85rem',
                                        color: 'var(--neon-cyan)'
                                    }}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>

                    <div style={{ marginTop: '4rem', textAlign: 'center' }}>
                        <a href="/resume.pdf" target="_blank" style={{
                            padding: '1rem 3rem',
                            background: 'var(--neon-purple)',
                            color: 'white',
                            fontWeight: 'bold',
                            borderRadius: '50px',
                            boxShadow: '0 0 20px var(--neon-purple)',
                            letterSpacing: '2px',
                            transition: 'transform 0.2s',
                            display: 'inline-block'
                        }}
                            className="hover-scale"
                        >
                            DOWNLOAD CV
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

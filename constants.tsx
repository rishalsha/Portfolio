
import { Project, Skill, Experience, GitCapability, DeploymentLog } from './types';

export const PROJECTS: Project[] = [
  {
    title: "Rumbly - NASM Sandboxed Exec",
    description: "Node.js platform for executing Assembly code in isolated environments. Contributed to core execution logic and sandboxing security protocols. Focused on safe execution of low-level instructions.",
    tags: ["NASM", "Node.js", "TypeScript", "Docker", "Systems"],
    github: "https://github.com/IamShaDoW666/rumbly",
    category: "Systems"
  },
  {
    title: "Habitat - IoT Ecosystem",
    description: "Home automation core built on ESP32/Tasmota. Control via a custom Flutter app with Alexa integration. Optimized for low-latency local IP command execution and scalable device management.",
    tags: ["Flutter", "Dart", "ESP32", "Tasmota", "IoT"],
    github: "https://github.com/rishalsha/Habitat",
    category: "IoT"
  },
  {
    title: "AutoFolio - AI Portfolio Gen",
    description: "Transform resumes into professional portfolios using local LLMs (Ollama llama3.2:3b). Features career insights, resume scoring, and job recommendations with a React/Spring Boot architecture.",
    tags: ["React", "Spring Boot", "Ollama", "PostgreSQL", "Java"],
    github: "https://github.com/rishalsha/Project-Mini",
    category: "Web"
  },
  {
    title: "Services App - Secure Media Vault",
    description: "A secure Flutter application for encrypted media storage. Features password protection, encrypted local storage via flutter_secure_storage, and integrated players for video and audio.",
    tags: ["Flutter", "Dart", "Cryptography", "Secure Storage", "Mobile"],
    github: "https://github.com/rishalsha/Services_App",
    category: "Mobile"
  },
  {
    title: "AI Resume Analysis System",
    description: "Enterprise AI parser using Python and LangChain. Implements semantic career analysis and matching logic with secure authentication and document parsing capabilities.",
    tags: ["Python", "LangChain", "Streamlit", "PostgreSQL", "SQLite"],
    github: "https://github.com/rishalsha/ResumeAnalysisAndJobRecommendation",
    category: "Web"
  },
  {
    title: "RFID Based Attendance System",
    description: "Designed and implemented a digital attendance management system using RFID technology. Automatically records user entry, validates identities, and persists data securely.",
    tags: ["Embedded C", "RFID", "Electronics", "Microcontrollers"],
    category: "Electronics"
  },
  {
    title: "Smart Car Parking System",
    description: "Automated parking management solution utilizing sensor-based detection to monitor slot availability in real-time, optimizing space utilization via automated control logic.",
    tags: ["Sensors", "Automation", "Embedded Systems", "Logic Control"],
    category: "Electronics"
  }
];

export const SKILLS: Skill[] = [
  // Languages
  { name: "Python", level: 95, category: "Language" },
  { name: "C / C++", level: 92, category: "Language" },
  { name: "Java", level: 90, category: "Language" },
  { name: "JavaScript / TypeScript", level: 88, category: "Language" },
  { name: "Dart", level: 86, category: "Language" },
  { name: "NASM Assembly", level: 85, category: "Language" },
  
  // Frontend
  { name: "Flutter / Dart", level: 90, category: "Frontend" },
  { name: "React + Tailwind", level: 88, category: "Frontend" },
  { name: "Python / Streamlit", level: 92, category: "Frontend" },
  { name: "HTML / CSS", level: 95, category: "Frontend" },

  // Backend
  { name: "Spring Boot / Java", level: 88, category: "Backend" },
  { name: "PostgreSQL / MongoDB", level: 94, category: "Backend" },
  { name: "MySQL / SQLite", level: 92, category: "Backend" },
  { name: "Express.js / Node.js", level: 90, category: "Backend" },

  // DevOps & Systems
  { name: "Docker / Git / GitHub", level: 94, category: "DevOps" },
  { name: "Linux / VIM", level: 90, category: "Systems" },
  { name: "OpenCore / Shell", level: 89, category: "Systems" },
  { name: "ESP / Arduino / Raspberry", level: 92, category: "Hardware" },
  { name: "BIOS / Hardware", level: 92, category: "Hardware" },
  
  // Electronics
  { name: "PCB / Circuit Design", level: 82, category: "Electronics" },
  { name: "Embedded C / IoT", level: 88, category: "Electronics" }
];

export const DEPLOYMENT_LOGS: DeploymentLog[] = [
  { platform: "DockerHub", status: "Deployed", task: "Containerized Spring Boot App" },
  { platform: "PostgreSQL", status: "Optimized", task: "Relational Schema Migration" },
  { platform: "Ollama", status: "Deployed", task: "Local LLM Inference Engine" },
  { platform: "MySQL", status: "Optimized", task: "Query Performance Tuning" },
  { platform: "GitHub", status: "Recovered", task: "Detached HEAD State Fix" }
];

export const EXPERIENCES: Experience[] = [
  {
    company: "Infosys Springboard",
    role: "Software Development Intern",
    period: "2025 – Present",
    location: "Remote",
    description: [
      "Architecting AI Resume Analysis systems with LangChain.",
      "Developing containerized microservices for job recommendation engines using Python and Spring Boot.",
      "Managing complex data schemas and backend service integration."
    ]
  },
  {
    company: "KELTRON",
    role: "Network Supervisor",
    period: "2023",
    location: "Kannur",
    description: [
      "Managed IT/Network ops for Govt Treasury Dept.",
      "Orchestrated Digital Signature (DSC) rollouts.",
      "Hardware-level systems auditing and maintenance."
    ]
  },
  {
    company: "SFO Technologies",
    role: "Production Technician",
    period: "2023",
    location: "Kochi",
    description: [
      "Specialized in precision wire harnessing for industrial electronics.",
      "Applied strict quality control for high-spec embedded systems."
    ]
  }
];

export const GIT_MASTERY: GitCapability[] = [
  { command: "ollama pull llama3.2:3b", description: "Deploying local AI models for on-premise inference" },
  { command: "docker build -t rishal/spring-backend .", description: "Containerizing Java Spring Boot microservices" },
  { command: "git checkout --detach", description: "State investigation & HEAD recovery protocols" },
  { command: "git remote add upstream", description: "Syncing forks & multi-remote management" }
];

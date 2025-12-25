
export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  category: 'IoT' | 'Systems' | 'Web' | 'Mobile' | 'Electronics' | 'Academic';
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Language' | 'Backend' | 'Frontend' | 'DevOps' | 'Electronics' | 'Systems' | 'Hardware';
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
  location: string;
}

export interface GitCapability {
  command: string;
  description: string;
}

export interface DeploymentLog {
  platform: string;
  status: 'Deployed' | 'Optimized' | 'Recovered';
  task: string;
}

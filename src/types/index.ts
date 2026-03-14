export interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools' | 'other';
}

export interface Project {
  name: string;
  description: string;
  techStack: string[];
  link?: string;
}

export interface Education {
  school: string;
  degree: string;
  period: string;
}

export interface ResumeData {
  avatar: string;
  name: string;
  title: string;
  location: string;
  email: string;
  github: string;
  bio: string;
  skills: Skill[];
  projects: Project[];
  education: Education[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  isStreaming?: boolean;
}

export type AvatarState = 'idle' | 'speaking' | 'listening' | 'loading';

export interface AvatarConfig {
  modelId: string;
  background: 'transparent' | 'gradient' | 'custom';
  backgroundColor?: string;
}

export interface DifyConfig {
  baseUrl: string;
  apiKey: string;
  appId: string;
}

export interface DigitalHumanConfig {
  apiEndpoint: string;
  modelId: string;
  audioEnabled: boolean;
}

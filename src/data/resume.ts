import type { ResumeData } from '../types';

export const defaultResume: ResumeData = {
  avatar: '/avatar.jpeg',
  name: 'Kyan Chen',
  title: 'AI Product Manager',
  location: 'ShenZhen, China',
  email: 'chen******@163.com',
  github: 'https://github.com/KyanChen-zy',
  bio: 'An experienced AI Product Manager with 5+ years of expertise in full-stack development. Passionate about building scalable web applications and exploring cutting-edge AI technologies. Specialized in product strategy, user experience design, and leading cross-functional teams to deliver innovative solutions.',

  projects: [
    {
      name: 'AI Chat Platform',
      description: 'Real-time chat application with AI integration using Dify workflow',
      techStack: ['React', 'Node.js', 'WebSocket', 'Dify API'],
    },
    {
      name: 'E-commerce Dashboard',
      description: 'Comprehensive admin panel with analytics and inventory management',
      techStack: ['Vue.js', 'Express', 'PostgreSQL', 'Chart.js'],
    },
    {
      name: 'DevOps Automation',
      description: 'CI/CD pipeline automation tool reducing deployment time by 60%',
      techStack: ['Python', 'Docker', 'Kubernetes', 'GitHub Actions'],
    },
  ],
  skills: [
    { name: 'React', level: 95, category: 'frontend' },
    { name: 'TypeScript', level: 90, category: 'frontend' },
    { name: 'Node.js', level: 88, category: 'backend' },
    { name: 'Python', level: 85, category: 'backend' },
    { name: 'PostgreSQL', level: 82, category: 'backend' },
    { name: 'Docker', level: 80, category: 'tools' },
    { name: 'AWS', level: 75, category: 'tools' },
    { name: 'GraphQL', level: 78, category: 'frontend' },
  ],
  education: [
    {
      school: 'Stanford University',
      degree: 'M.S. Computer Science',
      period: '2019 - 2021',
    },
    {
      school: 'UC Berkeley',
      degree: 'B.S. Computer Science',
      period: '2015 - 2019',
    },
  ],
};

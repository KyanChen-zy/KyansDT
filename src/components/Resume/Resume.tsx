import type { ResumeData } from '../../types';
import { defaultResume } from '../../data/resume';

interface ResumeProps {
  data?: ResumeData;
}

const skillCategoryColors = {
  frontend: 'from-cyan-400 to-blue-500',
  backend: 'from-blue-400 to-indigo-500',
  tools: 'from-sky-400 to-cyan-500',
  other: 'from-blue-300 to-purple-500',
};

export function Resume({ data = defaultResume }: ResumeProps) {
  return (
    <div className="h-full overflow-y-auto p-4 space-y-3 bg-white">
      <div className="flex flex-col items-center text-center space-y-2">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] blur-xl opacity-30" />
          <img
            src={data.avatar}
            alt={data.name}
            className="relative w-48 h-48 rounded-full border-2 border-[var(--color-accent-primary)]/50 object-cover shadow-md mt-4"
          />
        </div>
        <div>
          <h1 className="text-sm font-bold font-mono text-[var(--color-text-primary)] tracking-wide mt-1">
            {data.name}
          </h1>
          <p className="text-[var(--color-accent-primary)] font-mono text-2xl mt-1 tracking-tight">
            {data.title}
          </p>
        </div>
        <div className="flex items-center gap-1 text-[var(--color-text-secondary)] text-xs">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          {data.location}
        </div>
      </div>

      <div className="glass-card p-3 space-y-1.5">
        <p className="text-[var(--color-text-secondary)] text-xs leading-relaxed">
          {data.bio}
        </p>
      </div>

      <div className="glass-card p-3">
        <h2 className="text-[9px] font-mono font-semibold text-[var(--color-accent-primary)] mb-2 flex items-center gap-1 tracking-widest">
          <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          PROJECTS
        </h2>
        <div className="space-y-1.5">
          {data.projects.map((project) => (
            <div
              key={project.name}
              className="p-2 bg-[var(--color-bg-tertiary)]/50 rounded-lg border border-[var(--color-border)]/30 hover:border-[var(--color-accent-primary)]/20 transition-all cursor-pointer group"
            >
              <h3 className="text-xs font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-primary)] transition-colors">
                {project.name}
              </h3>
              <p className="text-[9px] text-[var(--color-text-secondary)] mt-0.5 line-clamp-2">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1 mt-1.5">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs font-mono bg-white/80 text-[var(--color-accent-primary)] rounded-md shadow-sm border border-[var(--color-accent-primary)]/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-3">
        <h2 className="text-[9px] font-mono font-semibold text-[var(--color-accent-primary)] mb-2 flex items-center gap-1 tracking-widest">
          <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          SKILLS
        </h2>
        <div className="space-y-1.5">
          {data.skills.map((skill) => (
            <div key={skill.name} className="space-y-0.5">
              <div className="flex justify-between text-[9px]">
                <span className="text-[var(--color-text-primary)] font-mono">{skill.name}</span>
                <span className="text-[var(--color-text-muted)]">{skill.level}%</span>
              </div>
              <div className="h-1 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${skillCategoryColors[skill.category]} rounded-full transition-all duration-700`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-2 pt-0.5">
        <a
          href={`mailto:${data.email}`}
          className="p-4 rounded-lg glass-card hover:bg-[var(--color-accent-primary)]/10 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-all"
        >
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </a>
        <a
          href={data.github}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-lg glass-card hover:bg-[var(--color-accent-primary)]/10 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-all"
        >
          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
          </svg>
        </a>
      </div>
    </div>
  );
}

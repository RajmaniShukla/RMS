import { projects } from "@/app/data";
import { SectionWrapper, TechBadge } from "@/app/components/ui";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <SectionWrapper id="projects" title="Projects & Systems" subtitle="Things I've built that actually run in production">
      {/* Featured projects */}
      {featured.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
          {featured.map((project) => (
            <div key={project.id} className="glow-card card-base p-5 sm:p-6 flex flex-col h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-bl-xl">
                Featured
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white font-bold text-lg mb-4">
                ★
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] mb-2">{project.title}</h3>
              <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed mb-4 flex-grow">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech: string) => <TechBadge key={tech} name={tech} variant="accent" />)}
              </div>
              {(project.link || project.github) && (
                <div className="flex gap-4 pt-4 border-t border-[var(--border)]">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-500 hover:text-indigo-400 transition-colors">
                      GitHub <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </a>
                  )}
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-500 hover:text-emerald-400 transition-colors">
                      Live Demo <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Rest of projects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {rest.map((project, index) => (
          <div key={project.id} className="glow-card card-base p-5 flex flex-col h-full">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white font-bold text-sm mb-4">
              {String(index + 1).padStart(2, "0")}
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] mb-2">{project.title}</h3>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4 flex-grow">{project.description}</p>
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {project.technologies.slice(0, 4).map((tech: string) => <TechBadge key={tech} name={tech} />)}
              {project.technologies.length > 4 && (
                <span className="px-2 py-1 text-xs text-[var(--text-muted)]">+{project.technologies.length - 4}</span>
              )}
            </div>
            {(project.link || project.github) && (
              <div className="mt-4 pt-4 border-t border-[var(--border)] flex gap-4">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-indigo-500 hover:text-indigo-400 font-medium transition-colors">GitHub →</a>
                )}
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-emerald-500 hover:text-emerald-400 font-medium transition-colors">Demo →</a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

import { experiences } from "@/app/data";
import { SectionWrapper } from "@/app/components/ui";

export default function Experience() {
  return (
    <SectionWrapper id="experience" title="Experience" subtitle="Where I've worked and what I've built">
      <div className="relative">
        <div className="hidden md:block absolute left-8 top-2 bottom-2 w-px bg-gradient-to-b from-indigo-500 via-indigo-300/50 to-transparent" />

        <div className="space-y-6 sm:space-y-8">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative md:pl-20">
              <div className="hidden md:flex absolute left-5 top-7 w-6 h-6 rounded-full bg-indigo-600 border-4 border-[var(--background)] shadow-lg shadow-indigo-600/30 items-center justify-center z-10">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>

              <div className="glow-card card-base p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">{exp.title}</h3>
                    <p className="text-indigo-500 font-semibold text-sm sm:text-base">
                      {exp.company}
                      {exp.location && <span className="text-[var(--text-muted)] font-normal"> · {exp.location}</span>}
                    </p>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800/50 text-xs font-medium text-indigo-700 dark:text-indigo-300 whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed mb-4">{exp.description}</p>

                {exp.highlights && exp.highlights.length > 0 && (
                  <ul className="space-y-2">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-3 text-[var(--text-secondary)] text-sm">
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

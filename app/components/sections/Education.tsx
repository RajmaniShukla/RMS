import { education } from "@/app/data";
import { SectionWrapper } from "@/app/components/ui";

export default function Education() {
  return (
    <SectionWrapper id="education" title="Education">
      <div className="space-y-4">
        {education.filter(e => e.id !== "gate").map((edu) => (
          <div key={edu.id} className="glow-card card-base p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl flex-shrink-0">
              🎓
            </div>
            <div className="flex-1">
              <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">{edu.institution}</h3>
              {edu.degree && <p className="text-indigo-500 font-medium text-sm sm:text-base">{edu.degree}</p>}
              {edu.description && <p className="text-[var(--text-secondary)] text-sm mt-1">{edu.description}</p>}
            </div>
            {edu.year && (
              <span className="inline-flex px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800/50 text-xs font-medium text-indigo-700 dark:text-indigo-300 whitespace-nowrap">
                {edu.year}
              </span>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

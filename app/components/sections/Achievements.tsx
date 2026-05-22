import { achievements } from "@/app/data";
import { SectionWrapper } from "@/app/components/ui";

const icons: Record<string, string> = {
  "gate-2020": "🎓",
  "ceh-v9": "🔐",
  "hackathon-iitg": "🏆",
};

export default function Achievements() {
  return (
    <SectionWrapper id="achievements" title="Achievements & Certifications">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {achievements.map((a) => (
          <div key={a.id} className="glow-card card-base p-5 flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-2xl shadow-lg flex-shrink-0">
              {icons[a.id] || "🏆"}
            </div>
            <div>
              <h3 className="text-base font-bold text-[var(--text-primary)] mb-1">{a.title}</h3>
              {a.description && <p className="text-sm text-[var(--text-secondary)] mb-2">{a.description}</p>}
              {a.year && (
                <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 text-xs font-medium text-amber-700 dark:text-amber-400">
                  {a.year}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

"use client";
import { personalInfo, contactDetails } from "@/app/data";
import { SectionWrapper } from "@/app/components/ui";

export default function About() {
  return (
    <SectionWrapper id="about" title="About Me" subtitle="The person behind the code">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-5">
          <p className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed">
            I&apos;m a <span className="text-indigo-500 font-semibold">Tech Lead</span> who lives at the intersection of infrastructure and AI — the part where systems either hold up under pressure or fall apart at 3 AM.
          </p>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed">
            I&apos;ve built ML pipelines at <span className="font-semibold text-[var(--text-primary)]">Wasserstoff</span> that cut processing time by 40%, led cloud infrastructure for a <span className="font-semibold text-[var(--text-primary)]">US-based AI startup (ShelfEx)</span>, and competed at <span className="font-semibold text-[var(--text-primary)]">IIT Guwahati</span> as a hackathon runner-up. GATE 2020 qualified. IIIT Hyderabad alumnus.
          </p>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed">
            I&apos;m most useful when there&apos;s a hard scaling challenge, no playbook yet, and the team needs someone who can go from architecture whiteboard to working CI/CD pipeline without losing the plot.
          </p>
        </div>

        <div className="card-base p-5 sm:p-6 space-y-4">
          <h3 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-widest mb-4">Quick Info</h3>

          {[
            { icon: "📍", label: "Location", value: contactDetails?.location || "India" },
            { icon: "💼", label: "Status", value: "Available for work", isStatus: true },
            { icon: "🎓", label: "Education", value: "IIIT Hyderabad" },
            { icon: "🏆", label: "Achievement", value: "GATE 2020 Qualified" },
          ].map((item) => (
            <div key={item.label} className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center flex-shrink-0 text-base">
                {item.icon}
              </div>
              <div>
                <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider">{item.label}</p>
                <p className="text-sm font-medium text-[var(--text-primary)] flex items-center gap-1.5">
                  {item.isStatus && <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />}
                  {item.value}
                </p>
              </div>
            </div>
          ))}

          <div className="pt-2 border-t border-[var(--border)]">
            <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">Contact</p>
            <a href={`mailto:${personalInfo.email}`} className="text-sm text-indigo-500 hover:text-indigo-400 break-all transition-colors">
              {personalInfo.email}
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

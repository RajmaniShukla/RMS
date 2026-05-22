import { personalInfo } from "@/app/data";
import { SectionWrapper } from "@/app/components/ui";

const platforms = [
  { name: "HackerRank", icon: "💻", gradient: "from-green-500 to-emerald-600", desc: "Problem Solving · Gold Badge" },
  { name: "LeetCode", icon: "🧩", gradient: "from-yellow-500 to-orange-500", desc: "Data Structures · Algorithms" },
  { name: "GeeksforGeeks", icon: "📚", gradient: "from-green-600 to-teal-600", desc: "DSA · Interview Prep" },
];

export default function CodingProfiles() {
  const links = personalInfo.socialLinks.filter(l => platforms.some(p => p.name === l.name));
  if (links.length === 0) return null;

  return (
    <SectionWrapper id="coding-profiles" title="Coding Profiles" subtitle="Problem solving and competitive programming">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {links.map((link) => {
          const p = platforms.find(p => p.name === link.name)!;
          return (
            <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer"
              className="glow-card card-base p-5 sm:p-6 flex flex-col items-center text-center group">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.gradient} flex items-center justify-center mb-4 text-2xl shadow-lg group-hover:scale-110 transition-transform`}>
                {p.icon}
              </div>
              <h3 className="text-base font-bold text-[var(--text-primary)] mb-1 group-hover:text-indigo-500 transition-colors">{link.name}</h3>
              <p className="text-xs text-[var(--text-muted)] mb-3">{p.desc}</p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-500">
                View Profile
                <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </a>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "@/app/components/ui";

const skillCategories = {
  All: null,
  Infrastructure: "Infrastructure",
  "AI/ML": "AI/ML",
  Engineering: "Engineering",
  Leadership: "Leadership",
};

const coreSkills = [
  { name: "Cloud Infrastructure & Scaling", category: "Infrastructure", icon: "☁️", level: 5 },
  { name: "AI/ML Production Systems", category: "AI/ML", icon: "🤖", level: 5 },
  { name: "Platform Reliability & DevOps", category: "Infrastructure", icon: "🔧", level: 4 },
  { name: "Backend & System Design", category: "Engineering", icon: "🏗️", level: 4 },
  { name: "Technical Leadership", category: "Leadership", icon: "🎯", level: 5 },
  { name: "Mentoring & Coaching", category: "Leadership", icon: "🌱", level: 4 },
];

const techGroups = [
  { label: "Languages", color: "accent", items: ["Python", "C/C++", "SQL", "Bash", "i4GL"] },
  { label: "Frameworks", color: "default", items: ["Flask", "FastAPI", "NumPy", "Pandas", "Scikit-learn"] },
  { label: "AI / ML", color: "accent", items: ["YOLO", "Faster R-CNN", "OpenCV", "NLTK", "PyTorch"] },
  { label: "Cloud", color: "emerald", items: ["AWS", "GCP", "Vercel", "EC2", "S3", "Lambda"] },
  { label: "Infrastructure", color: "default", items: ["Docker", "Kubernetes", "Linux", "CI/CD", "Terraform"] },
  { label: "Tools", color: "default", items: ["Git", "GitHub Actions", "Postman", "Prometheus", "Grafana"] },
];

function Dots({ level, max = 5 }: { level: number; max?: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < level ? "bg-indigo-500" : "bg-[var(--border)]"}`} />
      ))}
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState<string>("All");

  const filtered = active === "All" ? coreSkills : coreSkills.filter(s => s.category === active);

  return (
    <SectionWrapper id="skills" title="What I Do" subtitle="Skills, tools, and areas of expertise">
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {Object.keys(skillCategories).map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
              active === cat
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25"
                : "border border-[var(--border)] text-[var(--text-secondary)] hover:border-indigo-400 hover:text-indigo-500"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Core competencies */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-10">
        <AnimatePresence>
          {filtered.map((skill, i) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, delay: i * 0.05 }}
              className="glow-card card-base p-4 sm:p-5 flex items-start gap-3"
            >
              <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-xl flex-shrink-0">
                {skill.icon}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-[var(--text-primary)] mb-2">{skill.name}</p>
                <Dots level={skill.level} />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Technical skills grid */}
      <div className="card-base p-5 sm:p-7">
        <h3 className="text-base font-semibold text-[var(--text-primary)] mb-6">Technical Stack</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {techGroups.map((group) => (
            <div key={group.label}>
              <h4 className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-3">{group.label}</h4>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 text-xs font-medium bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)] rounded-lg hover:border-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

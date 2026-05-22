"use client";
import { motion } from "framer-motion";
import { personalInfo } from "@/app/data";
import { Button } from "@/app/components/ui";
import { useState, useEffect } from "react";

const roles = [
  "Tech Lead",
  "AI/ML Engineer",
  "Infrastructure Architect",
  "DevOps Engineer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIndex];
    if (typing) {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
        return () => clearTimeout(t);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIndex]);

  const stagger = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative min-h-[95vh] flex items-center overflow-hidden">
      {/* Gradient mesh blobs */}
      <div className="mesh-blob w-[500px] h-[500px] bg-indigo-500 top-[-100px] left-[-150px]" />
      <div className="mesh-blob w-[400px] h-[400px] bg-purple-500 bottom-[-80px] right-[-100px]" />
      <div className="mesh-blob w-[300px] h-[300px] bg-emerald-500 top-[40%] left-[40%]" />

      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid opacity-40 dark:opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Text */}
          <div>
            {/* Badge */}
            <motion.div
              {...stagger} transition={{ duration: 0.4, delay: 0.0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800/60 mb-6"
            >
              <span className="pulse-dot w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
              <span className="text-sm text-indigo-700 dark:text-indigo-300 font-medium">
                Available for opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              {...stagger} transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
            >
              <span className="text-[var(--text-primary)]">{personalInfo.name.split(" ")[0]} </span>
              <span className="gradient-text">{personalInfo.name.split(" ").slice(1).join(" ")}</span>
            </motion.h1>

            {/* Typing role */}
            <motion.div
              {...stagger} transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl sm:text-2xl md:text-3xl font-semibold text-[var(--text-secondary)] mb-5 h-9 flex items-center"
            >
              <span className="text-indigo-500">&gt;</span>
              <span className="ml-2">{displayed}</span>
              <span className="ml-0.5 inline-block w-0.5 h-6 bg-indigo-500 animate-[blink_1s_step-end_infinite]" />
            </motion.div>

            {/* Tagline */}
            <motion.p
              {...stagger} transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base sm:text-lg max-w-lg text-[var(--text-secondary)] mb-8 leading-relaxed"
            >
              I design infrastructure that lets AI ship fast and stay alive in production.
              Currently leading cloud systems at a US-based AI startup.
            </motion.p>

            {/* CTAs */}
            <motion.div
              {...stagger} transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 mb-8"
            >
              <Button href={personalInfo.resumeUrl} size="lg" variant="accent" className="w-full sm:w-auto justify-center" target="_blank">
                <span>📄</span> View Resume
              </Button>
              <Button href="#contact" variant="secondary" size="lg" className="w-full sm:w-auto justify-center">
                <span>💬</span> Get in Touch
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              {...stagger} transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-2"
            >
              {personalInfo.socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-indigo-600 dark:hover:text-indigo-400 border border-[var(--border)] hover:border-indigo-400 dark:hover:border-indigo-600 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/10 transition-all duration-200"
                >
                  {link.name}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right — Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:flex justify-center items-center"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-[-8px] rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-emerald-500 opacity-30 blur-xl" />
              <div className="absolute inset-[-3px] rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 opacity-60" />
              {/* Photo */}
              <div className="relative w-72 h-72 xl:w-80 xl:h-80 rounded-full overflow-hidden border-4 border-[var(--surface)]">
                {/* Replace src with actual photo once added */}
                <div className="w-full h-full bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900 flex items-center justify-center">
                  <span className="text-7xl font-bold gradient-text">RS</span>
                </div>
              </div>
              {/* Floating badge — Tech Lead */}
              <div className="absolute -bottom-3 -right-3 bg-[var(--surface)] border border-[var(--border)] rounded-xl px-3 py-2 shadow-xl">
                <p className="text-xs text-[var(--text-muted)]">Current Role</p>
                <p className="text-sm font-semibold text-[var(--text-primary)]">Tech Lead @ ShelfEx</p>
              </div>
              {/* Floating badge — Location */}
              <div className="absolute -top-3 -left-3 bg-[var(--surface)] border border-[var(--border)] rounded-xl px-3 py-2 shadow-xl">
                <p className="text-xs text-[var(--text-muted)]">Based in</p>
                <p className="text-sm font-semibold text-[var(--text-primary)]">📍 India</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

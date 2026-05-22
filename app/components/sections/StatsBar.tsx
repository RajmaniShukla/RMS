"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "4", label: "Companies" },
  { value: "7+", label: "Projects Shipped" },
  { value: "GATE", label: "2020 Qualified" },
  { value: "IIT-G", label: "Hackathon Runner-up" },
];

export default function StatsBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="border-y border-[var(--border)] bg-[var(--surface)]/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-wrap justify-center sm:justify-between gap-6 sm:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-center gap-3 group"
            >
              <span className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</span>
              <span className="text-sm text-[var(--text-muted)] max-w-[80px] leading-tight">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

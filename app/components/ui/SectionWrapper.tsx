"use client";
import { ReactNode, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SectionWrapperProps {
  id?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  showBorder?: boolean;
}

export default function SectionWrapper({ id, title, subtitle, children, className = "", showBorder = true }: SectionWrapperProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id={id}
      ref={ref}
      className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 ${showBorder ? "border-t border-[var(--border)]" : ""} ${className}`}
    >
      {title && (
        <motion.div
          className="mb-10 sm:mb-12 lg:mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--text-primary)]">
            {title}<span className="text-indigo-500">.</span>
          </h2>
          {subtitle && (
            <p className="mt-3 text-[var(--text-secondary)] text-base sm:text-lg max-w-2xl">{subtitle}</p>
          )}
          <div className="mt-4 h-1 w-12 bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full" />
        </motion.div>
      )}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {children}
      </motion.div>
    </section>
  );
}

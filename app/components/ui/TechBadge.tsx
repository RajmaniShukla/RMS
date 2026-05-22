interface TechBadgeProps {
  name: string;
  variant?: "default" | "accent" | "emerald";
}

export default function TechBadge({ name, variant = "default" }: TechBadgeProps) {
  const styles = {
    default: "bg-[var(--surface)] border-[var(--border)] text-[var(--text-secondary)] hover:border-indigo-400 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400",
    accent: "bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300",
    emerald: "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300",
  };
  return (
    <span className={`px-2.5 py-1 text-xs font-medium border rounded-lg transition-colors duration-200 ${styles[variant]}`}>
      {name}
    </span>
  );
}

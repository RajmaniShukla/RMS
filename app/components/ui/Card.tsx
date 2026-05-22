import { ReactNode, CSSProperties } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  padding?: "sm" | "md" | "lg";
  style?: CSSProperties;
}

const paddingStyles = { sm: "p-4", md: "p-4 sm:p-6", lg: "p-6 sm:p-8" };

export default function Card({ children, className = "", hover = true, glow = true, padding = "md", style }: CardProps) {
  return (
    <div
      className={`card-base ${paddingStyles[padding]} ${hover && glow ? "glow-card" : ""} ${hover && !glow ? "hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-lg transition-all duration-300" : ""} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

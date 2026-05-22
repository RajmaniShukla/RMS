import { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "accent";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps { variant?: ButtonVariant; size?: ButtonSize; children: ReactNode; className?: string; }
type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type LinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type Props = ButtonProps | LinkProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-600/25 hover:shadow-xl hover:shadow-indigo-600/30 active:scale-[0.98] btn-glow",
  secondary: "border border-[var(--border)] text-[var(--text-secondary)] hover:border-indigo-500 hover:text-indigo-500 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/10",
  ghost: "hover:bg-gray-100 dark:hover:bg-gray-800 text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
  accent: "bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-lg shadow-indigo-600/30 hover:shadow-xl hover:shadow-indigo-600/40 active:scale-[0.98] btn-glow",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm gap-1.5",
  md: "px-5 py-2.5 text-sm sm:text-base gap-2",
  lg: "px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg gap-2",
};

export default function Button({ variant = "primary", size = "md", children, className = "", ...props }: Props) {
  const baseStyles = "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 ease-out focus:outline-none focus:ring-4 focus:ring-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed";
  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if ("href" in props && props.href) {
    const { href, ...anchorProps } = props as LinkProps;
    return <a href={href} className={combinedClassName} {...anchorProps}>{children}</a>;
  }
  return <button className={combinedClassName} {...(props as ButtonProps)}>{children}</button>;
}

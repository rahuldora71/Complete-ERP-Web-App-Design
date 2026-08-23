import { cn } from "../../lib/utils";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline" | "accent";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export default function Button({
  variant = "primary",
  size = "md",
  loading,
  disabled,
  children,
  className,
  ...props
}: ButtonProps) {
  const base = "inline-flex items-center justify-center gap-2 font-medium transition-colors rounded cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-[var(--primary)] text-white hover:bg-[var(--primary)]/90 focus-visible:outline-[var(--primary)]",
    accent: "bg-[var(--accent)] text-white hover:bg-[var(--accent)]/90 focus-visible:outline-[var(--accent)]",
    secondary: "bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:bg-[var(--border)] focus-visible:outline-[var(--ring)]",
    outline: "border border-[var(--border)] bg-transparent text-[var(--foreground)] hover:bg-[var(--muted)] focus-visible:outline-[var(--ring)]",
    ghost: "bg-transparent text-[var(--foreground)] hover:bg-[var(--muted)] focus-visible:outline-[var(--ring)]",
    danger: "bg-[var(--destructive)] text-white hover:bg-[var(--destructive)]/90 focus-visible:outline-[var(--destructive)]",
  };

  const sizes = {
    sm: "h-7 px-2.5 text-xs",
    md: "h-9 px-4 text-sm",
    lg: "h-11 px-6 text-base",
  };

  return (
    <button
      disabled={disabled || loading}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {loading && (
        <span className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}

import { cn } from "../../lib/utils";
import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon?: LucideIcon;
  accent?: boolean;
  trend?: "up" | "down";
  onClick?: () => void;
  className?: string;
}

export default function MetricCard({ label, value, sub, icon: Icon, accent, trend, onClick, className }: MetricCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] p-4 flex flex-col gap-2",
        accent && "border-[var(--accent)]/30 bg-[var(--accent)]/5",
        onClick && "cursor-pointer hover:border-[var(--accent)]/50 transition-colors",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <span className="text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wide">{label}</span>
        {Icon && (
          <span className={cn("p-1.5 rounded", accent ? "bg-[var(--accent)]/15 text-[var(--accent)]" : "bg-[var(--muted)] text-[var(--muted-foreground)]")}>
            <Icon size={14} />
          </span>
        )}
      </div>
      <div className="flex items-end justify-between gap-2">
        <span className={cn("text-2xl font-bold tracking-tight", accent ? "text-[var(--accent)]" : "text-[var(--foreground)]")}>
          {value}
        </span>
        {sub && <span className="text-xs text-[var(--muted-foreground)] mb-1">{sub}</span>}
      </div>
    </div>
  );
}

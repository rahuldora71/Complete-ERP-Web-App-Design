import { cn } from "../../lib/utils";
import { STATUS_LABELS } from "../../data/mock";

const STATUS_ICONS: Record<string, string> = {
  draft: "○",
  confirmed: "◆",
  waiting_cutting: "◷",
  cutting: "✂",
  fabric_cut: "✂",
  stitching: "⚙",
  finishing: "◈",
  quality_check: "◎",
  alteration: "↻",
  ready: "✓",
  delivered: "✓✓",
  cancelled: "✕",
  pending: "○",
  in_progress: "⚙",
  completed: "✓",
  customer_check: "◎",
};

interface StatusBadgeProps {
  status: string;
  size?: "sm" | "md";
  className?: string;
}

export default function StatusBadge({ status, size = "md", className }: StatusBadgeProps) {
  const label = STATUS_LABELS[status] || status;
  const icon = STATUS_ICONS[status] || "●";

  return (
    <span
      className={cn(
        "status-badge inline-flex items-center gap-1 font-medium rounded",
        `status-${status}`,
        size === "sm" ? "text-[10px] px-1.5 py-0.5" : "text-xs px-2 py-1",
        className
      )}
    >
      <span className="opacity-70 text-[10px]">{icon}</span>
      {label}
    </span>
  );
}

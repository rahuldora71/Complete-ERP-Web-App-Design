import type { LucideIcon } from "lucide-react";
import Button from "./Button";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
}

export default function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {Icon && (
        <div className="p-4 rounded-full bg-[var(--muted)] mb-4">
          <Icon size={24} className="text-[var(--muted-foreground)]" />
        </div>
      )}
      <h3 className="text-sm font-semibold text-[var(--foreground)] mb-1">{title}</h3>
      {description && <p className="text-sm text-[var(--muted-foreground)] max-w-xs mb-4">{description}</p>}
      {action && (
        <Button variant="primary" size="sm" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}

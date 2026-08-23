import { useState } from "react";
import { Plus, CheckCircle } from "lucide-react";
import { alterations, orders, customers, workers } from "../data/mock";
import { formatDate } from "../lib/utils";
import StatusBadge from "../components/ui/StatusBadge";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { cn } from "../lib/utils";
import { useToast } from "../components/ui/Toast";

interface AlterationsPageProps {
  onViewOrder: (orderId: string) => void;
}

export default function AlterationsPage({ onViewOrder }: AlterationsPageProps) {
  const { toast } = useToast();
  const [filter, setFilter] = useState<"all" | "active" | "completed">("active");

  const filtered = alterations.filter((a) => {
    if (filter === "active") return a.status !== "completed";
    if (filter === "completed") return a.status === "completed";
    return true;
  });

  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-[900px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Alterations</h1>
          <p className="text-sm text-[var(--muted-foreground)]">{alterations.filter(a => a.status !== "completed").length} pending alterations</p>
        </div>
        <Button variant="accent" size="sm" onClick={() => {}}>
          <Plus size={14} /> New Alteration
        </Button>
      </div>

      <div className="flex gap-1.5">
        {(["all", "active", "completed"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "h-8 px-3 text-xs font-medium rounded border capitalize transition-colors",
              filter === f ? "bg-[var(--primary)] text-white border-[var(--primary)]" : "border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--muted)]"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((alt) => {
          const customer = customers.find((c) => c.id === alt.customerId);
          const worker = workers.find((w) => w.id === alt.assignedWorker);
          const order = orders.find((o) => o.id === alt.orderId);
          const garment = order?.garments.find((g) => g.id === alt.garmentId);

          return (
            <Card key={alt.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-[var(--accent)]">{alt.id}</span>
                    <StatusBadge status={alt.status} />
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-2 text-xs text-[var(--muted-foreground)]">
                    <button onClick={() => onViewOrder(alt.orderId)} className="font-mono hover:text-[var(--accent)]">{alt.orderId}</button>
                    <span>·</span>
                    <span className="font-medium text-[var(--foreground)]">{customer?.name}</span>
                    {garment && <span>· {garment.type} #{garment.garmentNumber}</span>}
                  </div>
                  <div className="mt-2 text-sm font-medium">{alt.issue}</div>
                  {alt.field && (
                    <div className="mt-1 flex items-center gap-2 text-xs">
                      <span className="text-[var(--muted-foreground)]">{alt.field}:</span>
                      <span className="font-medium line-through text-red-500">{alt.oldValue}</span>
                      <span className="text-[var(--muted-foreground)]">→</span>
                      <span className="font-medium text-amber-600">{alt.adjustment}</span>
                      <span className="text-[var(--muted-foreground)]">→</span>
                      <span className="font-medium text-green-600">{alt.newValue}</span>
                    </div>
                  )}
                  <div className="mt-2 flex items-center gap-3 text-xs text-[var(--muted-foreground)]">
                    {worker && <span>Worker: <span className="font-medium text-[var(--foreground)]">{worker.name}</span></span>}
                    <span>Created: {formatDate(alt.createdAt)}</span>
                    {alt.completedAt && <span>Completed: {formatDate(alt.completedAt)}</span>}
                  </div>
                </div>
                {alt.status !== "completed" && (
                  <div className="flex flex-col gap-2 shrink-0">
                    {alt.status === "pending" && (
                      <Button size="sm" variant="primary" onClick={() => toast("Alteration started.")}>Start</Button>
                    )}
                    {alt.status === "in_progress" && (
                      <Button size="sm" variant="accent" onClick={() => toast("Alteration moved to quality check.")}>
                        <CheckCircle size={12} /> Complete
                      </Button>
                    )}
                    {alt.status === "quality_check" && (
                      <Button size="sm" variant="accent" onClick={() => toast("Alteration ready.")}>
                        Mark Ready
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <CheckCircle size={32} className="mx-auto text-green-500 mb-2" />
            <p className="text-sm font-medium">No alterations found</p>
          </div>
        )}
      </div>
    </div>
  );
}

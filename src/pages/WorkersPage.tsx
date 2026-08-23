import { useState } from "react";
import { workers, orders } from "../data/mock";
import { Plus, Star } from "lucide-react";
import StatusBadge from "../components/ui/StatusBadge";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { cn } from "../lib/utils";

interface WorkersPageProps {
  onViewOrder: (orderId: string) => void;
}

export default function WorkersPage({ onViewOrder }: WorkersPageProps) {
  const [selectedWorkerId, setSelectedWorkerId] = useState<string | null>(null);

  const workerStaff = workers.filter((w) => ["worker"].includes(w.role));

  const getWorkerGarments = (workerId: string) =>
    orders.flatMap((o) => o.garments.filter((g) => g.workerAssigned === workerId).map((g) => ({ ...g, order: o })));

  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-[1200px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Workers</h1>
          <p className="text-sm text-[var(--muted-foreground)]">{workerStaff.filter(w => w.status === "active").length} active workers</p>
        </div>
        <Button variant="accent" size="sm" onClick={() => {}}>
          <Plus size={14} /> Add Worker
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {workerStaff.map((worker) => {
          const garments = getWorkerGarments(worker.id);
          const activeGarments = garments.filter((g) => !["delivered", "cancelled", "ready"].includes(g.status));
          const completedGarments = garments.filter((g) => ["delivered", "ready"].includes(g.status));

          return (
            <button
              key={worker.id}
              onClick={() => setSelectedWorkerId(selectedWorkerId === worker.id ? null : worker.id)}
              className={cn(
                "bg-[var(--card)] border rounded-[var(--radius-lg)] p-4 text-left transition-colors",
                selectedWorkerId === worker.id
                  ? "border-[var(--accent)] shadow-sm"
                  : "border-[var(--border)] hover:border-[var(--accent)]/40",
                worker.status === "inactive" && "opacity-60"
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-[var(--primary)] text-white flex items-center justify-center font-semibold">
                    {worker.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{worker.name}</div>
                    <div className="text-xs font-mono text-[var(--muted-foreground)]">{worker.employeeCode}</div>
                  </div>
                </div>
                <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full", worker.status === "active" ? "bg-green-100 text-green-700 border border-green-200" : "bg-[var(--muted)] text-[var(--muted-foreground)]")}>
                  {worker.status.toUpperCase()}
                </span>
              </div>
              <div className="flex gap-1.5 flex-wrap mb-3">
                {worker.specialization.map((s) => (
                  <span key={s} className="text-[10px] bg-[var(--muted)] px-2 py-0.5 rounded-full text-[var(--muted-foreground)]">{s}</span>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-[var(--muted)] rounded p-2">
                  <div className="text-lg font-bold">{activeGarments.length}</div>
                  <div className="text-[9px] text-[var(--muted-foreground)] uppercase">Active</div>
                </div>
                <div className="bg-[var(--muted)] rounded p-2">
                  <div className="text-lg font-bold">{garments.filter(g => g.status === "stitching").length}</div>
                  <div className="text-[9px] text-[var(--muted-foreground)] uppercase">In Progress</div>
                </div>
                <div className="bg-[var(--muted)] rounded p-2">
                  <div className="text-lg font-bold">{completedGarments.length}</div>
                  <div className="text-[9px] text-[var(--muted-foreground)] uppercase">Done</div>
                </div>
              </div>

              {/* Expanded assignments */}
              {selectedWorkerId === worker.id && activeGarments.length > 0 && (
                <div className="mt-3 pt-3 border-t border-[var(--border)] space-y-1.5">
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--muted-foreground)] mb-1">Current Assignments</div>
                  {activeGarments.map((g) => (
                    <div key={g.id} className="flex items-center justify-between text-xs">
                      <span className="font-mono text-[var(--muted-foreground)]">{g.id}</span>
                      <span>{g.type}</span>
                      <StatusBadge status={g.status} size="sm" />
                    </div>
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

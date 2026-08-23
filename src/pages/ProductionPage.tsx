import { useState } from "react";
import { orders, customers, workers, fabricSamples } from "../data/mock";
import { formatDateShort } from "../lib/utils";
import StatusBadge from "../components/ui/StatusBadge";
import { Card } from "../components/ui/Card";
import Button from "../components/ui/Button";
import { cn } from "../lib/utils";
import type { GarmentStatus } from "../types";

const KANBAN_COLS: { key: GarmentStatus; label: string }[] = [
  { key: "waiting_cutting", label: "Waiting for Cutting" },
  { key: "cutting", label: "Cutting" },
  { key: "fabric_cut", label: "Fabric Cut" },
  { key: "stitching", label: "Stitching" },
  { key: "finishing", label: "Finishing" },
  { key: "quality_check", label: "Quality Check" },
  { key: "alteration", label: "Alteration" },
  { key: "ready", label: "Ready" },
];

interface ProductionPageProps {
  onViewOrder: (orderId: string) => void;
}

export default function ProductionPage({ onViewOrder }: ProductionPageProps) {
  const [view, setView] = useState<"kanban" | "list">("list");
  const allGarments = orders.flatMap((o) => o.garments.map((g) => ({ ...g, order: o })));

  const activeGarments = allGarments.filter((g) =>
    !["delivered", "cancelled", "confirmed"].includes(g.status)
  );

  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Production</h1>
          <p className="text-sm text-[var(--muted-foreground)]">{activeGarments.length} garments in production</p>
        </div>
        <div className="flex gap-1.5">
          <button onClick={() => setView("list")} className={cn("h-8 px-3 text-xs font-medium rounded border transition-colors", view === "list" ? "bg-[var(--primary)] text-white border-[var(--primary)]" : "border-[var(--border)] text-[var(--muted-foreground)]")}>List</button>
          <button onClick={() => setView("kanban")} className={cn("h-8 px-3 text-xs font-medium rounded border transition-colors", view === "kanban" ? "bg-[var(--primary)] text-white border-[var(--primary)]" : "border-[var(--border)] text-[var(--muted-foreground)]")}>Kanban</button>
        </div>
      </div>

      {/* Summary row */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {KANBAN_COLS.map((col) => {
          const count = activeGarments.filter((g) => g.status === col.key).length;
          return (
            <div key={col.key} className={cn("shrink-0 px-3 py-2 rounded-lg border text-center min-w-[90px]", count > 0 ? "bg-[var(--card)] border-[var(--border)]" : "border-[var(--border)]/50 opacity-50")}>
              <div className="text-xl font-bold">{count}</div>
              <div className="text-[10px] text-[var(--muted-foreground)] leading-tight">{col.label}</div>
            </div>
          );
        })}
      </div>

      {view === "list" && (
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[var(--muted)] border-b border-[var(--border)]">
                <th className="text-left px-4 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Garment</th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Customer</th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Type</th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Sample</th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Worker</th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Delivery</th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Status</th>
              </tr>
            </thead>
            <tbody>
              {activeGarments.map((garment) => {
                const customer = customers.find((c) => c.id === garment.order.customerId);
                const worker = workers.find((w) => w.id === garment.workerAssigned);
                return (
                  <tr
                    key={garment.id}
                    onClick={() => onViewOrder(garment.orderId)}
                    className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--muted)] cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold">{garment.id}</td>
                    <td className="px-3 py-2.5 font-medium">{customer?.name}</td>
                    <td className="px-3 py-2.5">{garment.type}</td>
                    <td className="px-3 py-2.5 font-mono text-xs text-[var(--accent)]">{garment.fabricSampleId}</td>
                    <td className="px-3 py-2.5 text-[var(--muted-foreground)]">{worker?.name || "—"}</td>
                    <td className="px-3 py-2.5 text-[var(--muted-foreground)]">{formatDateShort(garment.order.deliveryDate)}</td>
                    <td className="px-3 py-2.5"><StatusBadge status={garment.status} size="sm" /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {view === "kanban" && (
        <div className="flex gap-3 overflow-x-auto pb-4">
          {KANBAN_COLS.map((col) => {
            const colGarments = activeGarments.filter((g) => g.status === col.key);
            return (
              <div key={col.key} className="shrink-0 w-64">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">{col.label}</span>
                  <span className="text-xs font-bold bg-[var(--muted)] px-1.5 py-0.5 rounded">{colGarments.length}</span>
                </div>
                <div className="space-y-2">
                  {colGarments.map((garment) => {
                    const customer = customers.find((c) => c.id === garment.order.customerId);
                    const worker = workers.find((w) => w.id === garment.workerAssigned);
                    return (
                      <button
                        key={garment.id}
                        onClick={() => onViewOrder(garment.orderId)}
                        className="w-full bg-[var(--card)] border border-[var(--border)] rounded-lg p-3 text-left hover:border-[var(--accent)]/40 transition-colors"
                      >
                        <div className="font-mono text-[10px] text-[var(--muted-foreground)]">{garment.id}</div>
                        <div className="text-sm font-semibold mt-0.5">{garment.type}</div>
                        <div className="text-xs text-[var(--muted-foreground)]">{customer?.name}</div>
                        <div className="mt-1.5 flex items-center justify-between">
                          <span className="font-mono text-[10px] text-[var(--accent)]">{garment.fabricSampleId}</span>
                          <span className="text-[10px] text-[var(--muted-foreground)]">Due {formatDateShort(garment.order.deliveryDate)}</span>
                        </div>
                        {worker && <div className="text-[10px] text-[var(--muted-foreground)] mt-1">{worker.name}</div>}
                      </button>
                    );
                  })}
                  {colGarments.length === 0 && (
                    <div className="h-16 flex items-center justify-center border border-dashed border-[var(--border)] rounded-lg text-xs text-[var(--muted-foreground)]">
                      Empty
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

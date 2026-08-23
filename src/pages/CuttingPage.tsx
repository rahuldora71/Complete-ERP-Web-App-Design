import { useState } from "react";
import { Scissors, CheckCircle, ChevronRight } from "lucide-react";
import { orders, customers, fabricSamples } from "../data/mock";
import { formatDateShort } from "../lib/utils";
import StatusBadge from "../components/ui/StatusBadge";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { cn } from "../lib/utils";
import { useToast } from "../components/ui/Toast";

interface CuttingPageProps {
  onViewOrder: (orderId: string) => void;
}

export default function CuttingPage({ onViewOrder }: CuttingPageProps) {
  const { toast } = useToast();
  const [selectedGarmentId, setSelectedGarmentId] = useState<string | null>(null);

  const cuttingGarments = orders.flatMap((o) =>
    o.garments
      .filter((g) => ["waiting_cutting", "cutting"].includes(g.status))
      .map((g) => ({ ...g, order: o }))
  );

  const selectedGarment = cuttingGarments.find((g) => g.id === selectedGarmentId);
  const selectedOrder = selectedGarment?.order;
  const selectedCustomer = selectedOrder ? customers.find((c) => c.id === selectedOrder.customerId) : null;
  const selectedSample = selectedGarment ? fabricSamples.find((f) => f.id === selectedGarment.fabricSampleId) : null;

  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-[1200px]">
      <div>
        <h1 className="text-xl font-bold">Cutting Queue</h1>
        <p className="text-sm text-[var(--muted-foreground)]">{cuttingGarments.length} garments awaiting cutting</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-4">
        {/* Queue List */}
        <div className="lg:col-span-2 space-y-2">
          {cuttingGarments.map((garment) => {
            const customer = customers.find((c) => c.id === garment.order.customerId);
            const isSelected = selectedGarmentId === garment.id;
            return (
              <button
                key={garment.id}
                onClick={() => setSelectedGarmentId(isSelected ? null : garment.id)}
                className={cn(
                  "w-full bg-[var(--card)] border rounded-[var(--radius-lg)] p-4 text-left transition-colors",
                  isSelected ? "border-[var(--accent)] shadow-sm" : "border-[var(--border)] hover:border-[var(--accent)]/40"
                )}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-mono text-xs font-semibold text-[var(--muted-foreground)]">{garment.id}</div>
                    <div className="text-sm font-semibold mt-0.5">{customer?.name}</div>
                    <div className="text-xs text-[var(--muted-foreground)]">{garment.type}</div>
                  </div>
                  <div className="text-right">
                    <StatusBadge status={garment.status} size="sm" />
                    <div className="text-[10px] text-[var(--muted-foreground)] mt-1">
                      Due {formatDateShort(garment.order.deliveryDate)}
                    </div>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span className="font-mono text-xs text-[var(--accent)]">{garment.fabricSampleId}</span>
                </div>
              </button>
            );
          })}
          {cuttingGarments.length === 0 && (
            <div className="py-12 text-center">
              <CheckCircle size={32} className="mx-auto text-green-500 mb-2" />
              <p className="text-sm font-medium text-[var(--foreground)]">Cutting queue is clear!</p>
              <p className="text-xs text-[var(--muted-foreground)]">All garments have been cut.</p>
            </div>
          )}
        </div>

        {/* Detail Panel */}
        {selectedGarment && selectedOrder && selectedCustomer ? (
          <div className="lg:col-span-3 space-y-4">
            <Card className="border-[var(--accent)]/30">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="font-mono text-xs text-[var(--muted-foreground)]">{selectedGarment.id}</div>
                  <h2 className="text-lg font-bold mt-0.5">{selectedCustomer.name} · {selectedGarment.type}</h2>
                </div>
                <Button variant="ghost" size="sm" onClick={() => onViewOrder(selectedOrder.id)}>
                  View Order <ChevronRight size={12} />
                </Button>
              </div>

              {/* Fabric Sample */}
              <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--muted)] mb-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)] mb-2">Fabric Sample</div>
                <div className="font-mono text-2xl font-bold text-[var(--accent)]">{selectedGarment.fabricSampleId}</div>
                {selectedSample && (
                  <div className="mt-1 text-sm text-[var(--muted-foreground)]">
                    Book {selectedSample.bookNumber} · Page {selectedSample.pageNumber}
                    {selectedSample.color && ` · ${selectedSample.color}`}
                  </div>
                )}
              </div>

              {/* Measurements */}
              <div className="mb-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)] mb-2">Cutting Measurements</div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-x-4 gap-y-2">
                  {Object.entries(selectedGarment.measurements)
                    .filter(([k, v]) => v !== undefined && !["baseFrom", "adjustments"].includes(k))
                    .map(([key, value]) => (
                      <div key={key} className="bg-[var(--muted)] rounded p-2">
                        <div className="text-[9px] uppercase text-[var(--muted-foreground)]">{key.replace(/([A-Z])/g, " $1").trim()}</div>
                        <div className="text-base font-bold">{value}{selectedGarment.unit === "inch" ? '"' : "cm"}</div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Instructions */}
              {selectedGarment.instructions && (
                <div className="mb-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-800">
                  <span className="font-semibold">Special Instructions: </span>
                  {selectedGarment.instructions}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                {selectedGarment.status === "waiting_cutting" && (
                  <Button variant="primary" onClick={() => {
                    toast("Cutting started for " + selectedGarment.id);
                  }} className="flex-1">
                    <Scissors size={14} /> Start Cutting
                  </Button>
                )}
                {selectedGarment.status === "cutting" && (
                  <Button variant="accent" onClick={() => {
                    toast("Fabric marked as cut. Moving to stitching queue.");
                    setSelectedGarmentId(null);
                  }} className="flex-1">
                    <CheckCircle size={14} /> Mark Fabric Cut
                  </Button>
                )}
              </div>
            </Card>
          </div>
        ) : (
          <div className="lg:col-span-3 flex items-center justify-center bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] min-h-48">
            <div className="text-center">
              <Scissors size={32} className="mx-auto text-[var(--muted-foreground)] mb-2" />
              <p className="text-sm text-[var(--muted-foreground)]">Select a garment to view cutting details</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

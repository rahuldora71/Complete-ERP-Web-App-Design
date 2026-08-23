import { useState } from "react";
import { Search, Plus, Ruler } from "lucide-react";
import { measurements, customers } from "../data/mock";
import { formatDate } from "../lib/utils";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";

interface MeasurementsPageProps {
  onViewCustomer: (customerId: string) => void;
}

export default function MeasurementsPage({ onViewCustomer }: MeasurementsPageProps) {
  const [search, setSearch] = useState("");

  const filtered = measurements.filter((m) => {
    const customer = customers.find((c) => c.id === m.customerId);
    return (
      m.id.toLowerCase().includes(search.toLowerCase()) ||
      customer?.name.toLowerCase().includes(search.toLowerCase()) ||
      customer?.phone.includes(search)
    );
  });

  const sortedMeasurements = [...filtered].sort((a, b) => b.takenAt.localeCompare(a.takenAt));

  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-[1000px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Measurements</h1>
          <p className="text-sm text-[var(--muted-foreground)]">
            {measurements.length} measurement records — historical, never overwritten
          </p>
        </div>
        <Button variant="accent" size="sm" onClick={() => {}}>
          <Plus size={14} /> New Measurement
        </Button>
      </div>

      <div className="p-3 rounded-lg border border-blue-200 bg-blue-50 text-xs text-blue-800">
        <strong>Note:</strong> Each measurement record is a permanent snapshot. Old records are never modified or deleted.
      </div>

      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by measurement ID, customer name or phone..."
          className="w-full h-9 pl-8 pr-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
        />
      </div>

      <div className="space-y-3">
        {sortedMeasurements.map((m) => {
          const customer = customers.find((c) => c.id === m.customerId);
          const isLatest = measurements
            .filter((x) => x.customerId === m.customerId)
            .sort((a, b) => b.takenAt.localeCompare(a.takenAt))[0]?.id === m.id;

          return (
            <Card key={m.id}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--accent)]">{m.id}</span>
                    {isLatest && (
                      <span className="text-[10px] font-semibold bg-green-100 text-green-700 px-2 py-0.5 rounded-full border border-green-200">
                        LATEST
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => onViewCustomer(m.customerId)}
                    className="text-sm font-semibold text-[var(--accent)] hover:underline mt-0.5 block"
                  >
                    {customer?.name}
                  </button>
                  <div className="text-xs text-[var(--muted-foreground)]">
                    {formatDate(m.takenAt)} · Taken by {m.takenBy} · {m.unit}
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => onViewCustomer(m.customerId)}>
                  View
                </Button>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-x-4 gap-y-2">
                {Object.entries(m.measurements)
                  .filter(([, v]) => v !== undefined)
                  .slice(0, 8)
                  .map(([key, value]) => (
                    <div key={key}>
                      <div className="text-[9px] uppercase text-[var(--muted-foreground)]">
                        {key.replace(/([A-Z])/g, " $1").trim().split(" ").slice(0, 2).join(" ")}
                      </div>
                      <div className="text-sm font-semibold">{value}&quot;</div>
                    </div>
                  ))}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

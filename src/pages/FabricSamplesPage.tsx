import { useState } from "react";
import { Search, BookOpen } from "lucide-react";
import { fabricSamples, customers, orders } from "../data/mock";
import { formatDate } from "../lib/utils";
import StatusBadge from "../components/ui/StatusBadge";
import { Card } from "../components/ui/Card";

interface FabricSamplesPageProps {
  onViewOrder: (orderId: string) => void;
}

export default function FabricSamplesPage({ onViewOrder }: FabricSamplesPageProps) {
  const [search, setSearch] = useState("");

  const filtered = fabricSamples.filter((s) => {
    const customer = customers.find((c) => c.id === s.customerId);
    return (
      s.id.toLowerCase().includes(search.toLowerCase()) ||
      customer?.name.toLowerCase().includes(search.toLowerCase()) ||
      s.orderId.toLowerCase().includes(search.toLowerCase()) ||
      s.pageNumber.includes(search)
    );
  });

  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-[1000px]">
      <div>
        <h1 className="text-xl font-bold">Fabric Sample Register</h1>
        <p className="text-sm text-[var(--muted-foreground)]">
          Each entry represents a physical sample-book page — not a fabric roll.
        </p>
      </div>

      <div className="p-3 rounded-lg border border-amber-200 bg-amber-50 text-xs text-amber-800">
        <strong>Important:</strong> Every customer fabric selection gets its own unique sample-book page. FS-004821 and FS-004822 may be the same physical fabric, but they belong to different customers and orders.
      </div>

      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by sample code, order, customer, or page..."
          className="w-full h-9 pl-8 pr-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
        />
      </div>

      <div className="hidden lg:block bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[var(--muted)] border-b border-[var(--border)]">
              <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Sample</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Book · Page</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Color / Description</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Customer</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Order</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Date</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((sample) => {
              const customer = customers.find((c) => c.id === sample.customerId);
              return (
                <tr key={sample.id} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--muted)] transition-colors">
                  <td className="px-5 py-3 font-mono text-sm font-bold text-[var(--accent)]">{sample.id}</td>
                  <td className="px-3 py-3 text-[var(--muted-foreground)]">
                    Book {sample.bookNumber} · Page {sample.pageNumber}
                  </td>
                  <td className="px-3 py-3">
                    <div>{sample.color || "—"}</div>
                    {sample.description && <div className="text-xs text-[var(--muted-foreground)]">{sample.description}</div>}
                  </td>
                  <td className="px-3 py-3 font-medium">{customer?.name}</td>
                  <td className="px-3 py-3">
                    <button
                      onClick={() => onViewOrder(sample.orderId)}
                      className="font-mono text-xs text-[var(--accent)] hover:underline"
                    >
                      {sample.orderId}
                    </button>
                  </td>
                  <td className="px-3 py-3 text-[var(--muted-foreground)]">{formatDate(sample.createdAt)}</td>
                  <td className="px-3 py-3">
                    <StatusBadge status={sample.status === "in_production" ? "stitching" : sample.status === "completed" ? "delivered" : "confirmed"} size="sm" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="lg:hidden space-y-3">
        {filtered.map((sample) => {
          const customer = customers.find((c) => c.id === sample.customerId);
          return (
            <Card key={sample.id}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-mono text-base font-bold text-[var(--accent)]">{sample.id}</div>
                  <div className="text-xs text-[var(--muted-foreground)] mt-0.5">
                    Book {sample.bookNumber} · Page {sample.pageNumber}
                  </div>
                </div>
                <StatusBadge status={sample.status === "in_production" ? "stitching" : "delivered"} size="sm" />
              </div>
              <div className="mt-2 border border-dashed border-[var(--border)] rounded p-2.5 text-center font-mono text-xs text-[var(--muted-foreground)] bg-[var(--muted)]">
                SARPANCH FASHION FAB<br />
                SAMPLE: <strong>{sample.id}</strong><br />
                BOOK: {sample.bookNumber} · PAGE: {sample.pageNumber}<br />
                {sample.color && sample.color}
              </div>
              <div className="mt-2 flex justify-between text-xs text-[var(--muted-foreground)]">
                <span>{customer?.name}</span>
                <button onClick={() => onViewOrder(sample.orderId)} className="font-mono text-[var(--accent)] hover:underline">{sample.orderId}</button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

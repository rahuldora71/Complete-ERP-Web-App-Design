import { useState } from "react";
import { Search, Plus, ChevronRight, Filter } from "lucide-react";
import { orders, customers } from "../data/mock";
import { formatCurrency, formatDateShort } from "../lib/utils";
import StatusBadge from "../components/ui/StatusBadge";
import Button from "../components/ui/Button";
import { cn } from "../lib/utils";

interface OrdersPageProps {
  onViewOrder: (orderId: string) => void;
  onCreateOrder: () => void;
}

const STATUS_FILTERS = ["all", "confirmed", "cutting", "stitching", "quality_check", "ready", "delivered"] as const;

export default function OrdersPage({ onViewOrder, onCreateOrder }: OrdersPageProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = orders.filter((o) => {
    const customer = customers.find((c) => c.id === o.customerId);
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      customer?.name.toLowerCase().includes(search.toLowerCase()) ||
      customer?.phone.includes(search);
    const matchesStatus = statusFilter === "all" || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const sorted = [...filtered].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-[1200px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Orders</h1>
          <p className="text-sm text-[var(--muted-foreground)]">{orders.length} total orders</p>
        </div>
        <Button variant="accent" size="sm" onClick={onCreateOrder}>
          <Plus size={14} />
          New Order
        </Button>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID, customer name or phone..."
            className="w-full h-9 pl-8 pr-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
          />
        </div>
      </div>

      {/* Status filter pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setStatusFilter(f)}
            className={cn(
              "h-7 px-3 text-xs font-medium rounded-full border whitespace-nowrap transition-colors capitalize",
              statusFilter === f
                ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                : "border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--muted)]"
            )}
          >
            {f === "all" ? "All Orders" : f.replace(/_/g, " ")}
            {f !== "all" && (
              <span className="ml-1.5 opacity-70">
                {orders.filter((o) => o.status === f).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[var(--muted)] border-b border-[var(--border)]">
              <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Order</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Customer</th>
              <th className="text-center px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Garments</th>
              <th className="text-right px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Total</th>
              <th className="text-right px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Due</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Created</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Delivery</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Status</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((order) => {
              const customer = customers.find((c) => c.id === order.customerId);
              return (
                <tr
                  key={order.id}
                  onClick={() => onViewOrder(order.id)}
                  className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--muted)] cursor-pointer transition-colors"
                >
                  <td className="px-5 py-3 font-mono text-xs font-semibold text-[var(--foreground)]">{order.id}</td>
                  <td className="px-3 py-3 font-medium">{customer?.name}</td>
                  <td className="px-3 py-3 text-center text-[var(--muted-foreground)]">{order.garments.length}</td>
                  <td className="px-3 py-3 text-right font-semibold">{formatCurrency(order.total)}</td>
                  <td className="px-3 py-3 text-right">
                    {order.balance > 0 ? (
                      <span className="text-amber-600 font-medium">{formatCurrency(order.balance)}</span>
                    ) : (
                      <span className="text-green-600 text-xs">Paid</span>
                    )}
                  </td>
                  <td className="px-3 py-3 text-[var(--muted-foreground)]">{formatDateShort(order.createdAt)}</td>
                  <td className="px-3 py-3 text-[var(--muted-foreground)]">{formatDateShort(order.deliveryDate)}</td>
                  <td className="px-3 py-3"><StatusBadge status={order.status} size="sm" /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {sorted.length === 0 && (
          <div className="py-12 text-center text-sm text-[var(--muted-foreground)]">No orders found</div>
        )}
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-2">
        {sorted.map((order) => {
          const customer = customers.find((c) => c.id === order.customerId);
          return (
            <button
              key={order.id}
              onClick={() => onViewOrder(order.id)}
              className="w-full bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] p-4 text-left hover:border-[var(--accent)]/30 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-mono text-xs font-bold">{order.id}</div>
                  <div className="text-sm font-semibold mt-0.5">{customer?.name}</div>
                  <div className="text-xs text-[var(--muted-foreground)] mt-0.5">
                    {order.garments.length} garments · Due {formatDateShort(order.deliveryDate)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold">{formatCurrency(order.total)}</div>
                  {order.balance > 0 ? (
                    <div className="text-xs text-amber-600 font-medium">Due {formatCurrency(order.balance)}</div>
                  ) : (
                    <div className="text-xs text-green-600">Paid</div>
                  )}
                </div>
              </div>
              <div className="mt-2.5 flex items-center justify-between">
                <StatusBadge status={order.status} size="sm" />
                <ChevronRight size={14} className="text-[var(--muted-foreground)]" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

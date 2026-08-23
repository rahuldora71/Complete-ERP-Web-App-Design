import { useState } from "react";
import { Search, Plus, CreditCard } from "lucide-react";
import { orders, customers, payments } from "../data/mock";
import { formatCurrency, formatDateShort } from "../lib/utils";
import StatusBadge from "../components/ui/StatusBadge";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { cn } from "../lib/utils";
import { useToast } from "../components/ui/Toast";

interface BillingPageProps {
  onViewOrder: (orderId: string) => void;
}

export default function BillingPage({ onViewOrder }: BillingPageProps) {
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "pending" | "paid">("all");
  const [showPayDialog, setShowPayDialog] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [payAmount, setPayAmount] = useState("");
  const [payMethod, setPayMethod] = useState("upi");

  const filtered = orders.filter((o) => {
    const customer = customers.find((c) => c.id === o.customerId);
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      customer?.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "pending" && o.balance > 0) ||
      (filter === "paid" && o.balance === 0);
    return matchesSearch && matchesFilter && o.status !== "cancelled";
  });

  const sorted = [...filtered].sort((a, b) => b.balance - a.balance);

  const totalPending = orders.reduce((s, o) => s + o.balance, 0);
  const totalCollected = payments.reduce((s, p) => s + p.amount, 0);

  const openPayDialog = (orderId: string) => {
    const order = orders.find((o) => o.id === orderId)!;
    setSelectedOrderId(orderId);
    setPayAmount(order.balance.toString());
    setShowPayDialog(true);
  };

  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-[1200px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Billing</h1>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="flex flex-col gap-1">
          <span className="text-xs text-[var(--muted-foreground)]">Total Collected</span>
          <span className="text-xl font-bold text-green-600">{formatCurrency(totalCollected)}</span>
        </Card>
        <Card className={cn("flex flex-col gap-1", totalPending > 0 && "border-amber-200")}>
          <span className="text-xs text-[var(--muted-foreground)]">Total Pending</span>
          <span className="text-xl font-bold text-amber-600">{formatCurrency(totalPending)}</span>
        </Card>
        <Card className="flex flex-col gap-1">
          <span className="text-xs text-[var(--muted-foreground)]">Pending Orders</span>
          <span className="text-xl font-bold">{orders.filter(o => o.balance > 0).length}</span>
        </Card>
        <Card className="flex flex-col gap-1">
          <span className="text-xs text-[var(--muted-foreground)]">Fully Paid</span>
          <span className="text-xl font-bold text-green-600">{orders.filter(o => o.balance === 0).length}</span>
        </Card>
      </div>

      {/* Filter */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search orders or customers..."
            className="w-full h-9 pl-8 pr-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
          />
        </div>
        <div className="flex gap-1.5">
          {(["all", "pending", "paid"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "h-9 px-3 text-xs font-medium rounded border capitalize transition-colors",
                filter === f ? "bg-[var(--primary)] text-white border-[var(--primary)]" : "border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--muted)]"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="hidden lg:block bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[var(--muted)] border-b border-[var(--border)]">
              <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Order</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Customer</th>
              <th className="text-right px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Total</th>
              <th className="text-right px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Paid</th>
              <th className="text-right px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Balance</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Status</th>
              <th className="px-3 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((order) => {
              const customer = customers.find((c) => c.id === order.customerId);
              return (
                <tr key={order.id} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--muted)] transition-colors">
                  <td
                    className="px-5 py-3 font-mono text-xs font-semibold cursor-pointer text-[var(--accent)]"
                    onClick={() => onViewOrder(order.id)}
                  >
                    {order.id}
                  </td>
                  <td className="px-3 py-3 font-medium">{customer?.name}</td>
                  <td className="px-3 py-3 text-right">{formatCurrency(order.total)}</td>
                  <td className="px-3 py-3 text-right text-green-600">{formatCurrency(order.paid)}</td>
                  <td className="px-3 py-3 text-right">
                    {order.balance > 0 ? (
                      <span className="text-amber-600 font-semibold">{formatCurrency(order.balance)}</span>
                    ) : (
                      <span className="text-green-600 font-medium">Clear</span>
                    )}
                  </td>
                  <td className="px-3 py-3"><StatusBadge status={order.status} size="sm" /></td>
                  <td className="px-3 py-3">
                    {order.balance > 0 && (
                      <Button variant="accent" size="sm" onClick={() => openPayDialog(order.id)}>
                        <Plus size={12} /> Pay
                      </Button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile */}
      <div className="lg:hidden space-y-2">
        {sorted.map((order) => {
          const customer = customers.find((c) => c.id === order.customerId);
          return (
            <Card key={order.id} className="cursor-pointer hover:border-[var(--accent)]/30 transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <button className="font-mono text-xs font-bold text-[var(--accent)]" onClick={() => onViewOrder(order.id)}>{order.id}</button>
                  <div className="text-sm font-medium mt-0.5">{customer?.name}</div>
                  <StatusBadge status={order.status} size="sm" className="mt-1" />
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold">{formatCurrency(order.total)}</div>
                  {order.balance > 0 ? (
                    <div className="text-sm font-semibold text-amber-600">Due {formatCurrency(order.balance)}</div>
                  ) : (
                    <div className="text-xs text-green-600 font-medium">Paid</div>
                  )}
                </div>
              </div>
              {order.balance > 0 && (
                <div className="mt-3 pt-3 border-t border-[var(--border)]">
                  <Button variant="accent" size="sm" className="w-full" onClick={() => openPayDialog(order.id)}>
                    <CreditCard size={12} /> Add Payment
                  </Button>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Payment Dialog */}
      {showPayDialog && selectedOrderId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowPayDialog(false)} />
          <div className="relative bg-[var(--card)] rounded-[var(--radius-lg)] border border-[var(--border)] p-6 w-full max-w-sm shadow-xl">
            <h2 className="text-base font-semibold mb-1">Add Payment</h2>
            <p className="text-xs text-[var(--muted-foreground)] mb-4 font-mono">{selectedOrderId}</p>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Amount (₹)</label>
                <input type="number" value={payAmount} onChange={(e) => setPayAmount(e.target.value)}
                  className="mt-1 w-full h-10 px-3 rounded border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" />
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Method</label>
                <select value={payMethod} onChange={(e) => setPayMethod(e.target.value)}
                  className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none">
                  {["cash", "upi", "card", "bank_transfer", "other"].map((m) => (
                    <option key={m} value={m}>{m.replace("_", " ").toUpperCase()}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <Button variant="outline" size="sm" className="flex-1" onClick={() => setShowPayDialog(false)}>Cancel</Button>
              <Button variant="accent" size="sm" className="flex-1" onClick={() => {
                toast(`Payment of ${formatCurrency(Number(payAmount))} recorded.`);
                setShowPayDialog(false);
              }}>
                Record Payment
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { payments, customers, orders } from "../data/mock";
import { formatCurrency, formatDate } from "../lib/utils";
import { Card } from "../components/ui/Card";
import MetricCard from "../components/ui/MetricCard";
import { IndianRupee, Wallet } from "lucide-react";

interface PaymentsPageProps {
  onViewOrder: (orderId: string) => void;
}

export default function PaymentsPage({ onViewOrder }: PaymentsPageProps) {
  const total = payments.reduce((s, p) => s + p.amount, 0);
  const today = payments.filter((p) => p.date === "2026-08-21").reduce((s, p) => s + p.amount, 0);

  const methodTotals: Record<string, number> = {};
  payments.forEach((p) => {
    methodTotals[p.method] = (methodTotals[p.method] || 0) + p.amount;
  });

  const sorted = [...payments].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="p-4 lg:p-6 space-y-5 max-w-[900px]">
      <div>
        <h1 className="text-xl font-bold">Payments</h1>
        <p className="text-sm text-[var(--muted-foreground)]">{payments.length} payment records</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <MetricCard label="Total Collected" value={formatCurrency(total)} icon={IndianRupee} accent />
        <MetricCard label="Today's Collection" value={formatCurrency(today)} icon={Wallet} />
        {Object.entries(methodTotals).map(([method, amount]) => (
          <MetricCard key={method} label={method.replace("_", " ").toUpperCase()} value={formatCurrency(amount)} />
        ))}
      </div>

      <Card padding="none">
        <div className="px-5 py-3 border-b border-[var(--border)]">
          <h2 className="text-sm font-semibold">All Payments</h2>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {sorted.map((payment) => {
            const customer = customers.find((c) => c.id === payment.customerId);
            return (
              <div key={payment.id} className="flex items-center justify-between px-5 py-3 hover:bg-[var(--muted)] transition-colors">
                <div>
                  <div className="text-xs font-mono font-medium text-[var(--muted-foreground)]">{payment.id}</div>
                  <div className="text-sm font-medium">{customer?.name}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <button
                      onClick={() => onViewOrder(payment.orderId)}
                      className="text-xs font-mono text-[var(--accent)] hover:underline"
                    >
                      {payment.orderId}
                    </button>
                    <span className="text-xs text-[var(--muted-foreground)]">·</span>
                    <span className="text-xs text-[var(--muted-foreground)] uppercase">{payment.method.replace("_", " ")}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-green-600">+{formatCurrency(payment.amount)}</div>
                  <div className="text-xs text-[var(--muted-foreground)]">{formatDate(payment.date)}</div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

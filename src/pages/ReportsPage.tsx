import { orders, payments, expenses, workers } from "../data/mock";
import { formatCurrency } from "../lib/utils";
import { Card } from "../components/ui/Card";
import MetricCard from "../components/ui/MetricCard";
import { BarChart3, IndianRupee, TrendingUp, Users, Package } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/utils";

const MONTHS = ["Jun", "Jul", "Aug"];
const MONTHLY_REVENUE = [42000, 58000, 45000];
const MONTHLY_ORDERS = [18, 24, 12];

export default function ReportsPage() {
  const [period, setPeriod] = useState<"today" | "week" | "month">("month");

  const totalRevenue = payments.reduce((s, p) => s + p.amount, 0);
  const totalOrders = orders.length;
  const avgOrderValue = totalRevenue / totalOrders;
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const profit = totalRevenue - totalExpenses;

  const statusBreakdown = [
    { label: "Delivered", count: orders.filter(o => o.status === "delivered").length, color: "bg-green-500" },
    { label: "In Production", count: orders.filter(o => ["stitching", "cutting", "finishing"].includes(o.status)).length, color: "bg-blue-500" },
    { label: "Quality Check", count: orders.filter(o => o.status === "quality_check").length, color: "bg-purple-500" },
    { label: "Ready", count: orders.filter(o => o.status === "ready").length, color: "bg-emerald-500" },
    { label: "Alteration", count: orders.filter(o => o.status === "alteration").length, color: "bg-amber-500" },
  ];

  const maxRevenue = Math.max(...MONTHLY_REVENUE);

  return (
    <div className="p-4 lg:p-6 space-y-5 max-w-[1200px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Reports</h1>
          <p className="text-sm text-[var(--muted-foreground)]">Business performance overview</p>
        </div>
        <div className="flex gap-1.5">
          {(["today", "week", "month"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={cn("h-8 px-3 text-xs font-medium rounded border capitalize transition-colors",
                period === p ? "bg-[var(--primary)] text-white border-[var(--primary)]" : "border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--muted)]")}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <MetricCard label="Total Revenue" value={formatCurrency(totalRevenue)} icon={IndianRupee} accent />
        <MetricCard label="Total Orders" value={totalOrders} icon={BarChart3} />
        <MetricCard label="Avg. Order Value" value={formatCurrency(Math.round(avgOrderValue))} icon={TrendingUp} />
        <MetricCard label="Net Profit" value={formatCurrency(profit)} icon={IndianRupee} />
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Revenue Chart */}
        <Card>
          <h3 className="text-sm font-semibold mb-4">Monthly Revenue</h3>
          <div className="flex items-end gap-3 h-32">
            {MONTHS.map((month, i) => (
              <div key={month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs font-medium">{formatCurrency(MONTHLY_REVENUE[i])}</span>
                <div
                  className={cn("w-full rounded-t transition-all", i === 2 ? "bg-[var(--accent)]" : "bg-[var(--primary)]/30")}
                  style={{ height: `${(MONTHLY_REVENUE[i] / maxRevenue) * 80}px` }}
                />
                <span className="text-xs text-[var(--muted-foreground)]">{month}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Order Status Breakdown */}
        <Card>
          <h3 className="text-sm font-semibold mb-4">Order Status Breakdown</h3>
          <div className="space-y-3">
            {statusBreakdown.map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--muted-foreground)]">{item.label}</span>
                  <span className="font-medium">{item.count}</span>
                </div>
                <div className="h-2 bg-[var(--muted)] rounded-full overflow-hidden">
                  <div
                    className={cn("h-full rounded-full", item.color)}
                    style={{ width: `${(item.count / totalOrders) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Payment Methods */}
        <Card>
          <h3 className="text-sm font-semibold mb-4">Payments by Method</h3>
          <div className="space-y-2">
            {["upi", "cash", "card", "bank_transfer"].map((method) => {
              const total = payments.filter(p => p.method === method).reduce((s, p) => s + p.amount, 0);
              const totalAll = payments.reduce((s, p) => s + p.amount, 0);
              if (total === 0) return null;
              return (
                <div key={method} className="flex items-center justify-between py-1.5 border-b border-[var(--border)] last:border-0">
                  <span className="text-sm text-[var(--muted-foreground)] capitalize">{method.replace("_", " ").toUpperCase()}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[var(--muted-foreground)]">{Math.round((total / totalAll) * 100)}%</span>
                    <span className="text-sm font-semibold">{formatCurrency(total)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Expenses */}
        <Card>
          <h3 className="text-sm font-semibold mb-4">Expenses by Category</h3>
          <div className="space-y-2">
            {["Rent", "Worker Payment", "Electricity", "Machine Maintenance", "Packaging", "Transport"].map((cat) => {
              const total = expenses.filter(e => e.category === cat).reduce((s, e) => s + e.amount, 0);
              if (total === 0) return null;
              return (
                <div key={cat} className="flex justify-between py-1.5 border-b border-[var(--border)] last:border-0">
                  <span className="text-sm text-[var(--muted-foreground)]">{cat}</span>
                  <span className="text-sm font-semibold">{formatCurrency(total)}</span>
                </div>
              );
            })}
            <div className="flex justify-between pt-2 font-semibold">
              <span>Total Expenses</span>
              <span className="text-red-600">{formatCurrency(totalExpenses)}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

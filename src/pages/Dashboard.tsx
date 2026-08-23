import { ShoppingBag, IndianRupee, Clock, CheckCircle, Scissors, AlertCircle, TrendingUp } from "lucide-react";
import MetricCard from "../components/ui/MetricCard";
import StatusBadge from "../components/ui/StatusBadge";
import { Card, CardHeader, CardTitle } from "../components/ui/Card";
import { orders, customers, alterations, payments } from "../data/mock";
import { formatCurrency, formatDateShort } from "../lib/utils";
import type { PageId } from "../components/layout/Sidebar";

interface DashboardProps {
  onNavigate: (page: PageId) => void;
  onViewOrder: (orderId: string) => void;
}

const PIPELINE_STAGES = [
  { key: "waiting_cutting", label: "Waiting Cut" },
  { key: "cutting", label: "Cutting" },
  { key: "stitching", label: "Stitching" },
  { key: "finishing", label: "Finishing" },
  { key: "quality_check", label: "QC" },
  { key: "alteration", label: "Alteration" },
  { key: "ready", label: "Ready" },
];

export default function Dashboard({ onNavigate, onViewOrder }: DashboardProps) {
  const today = "2026-08-21";
  const todayOrders = orders.filter((o) => o.createdAt === today);
  const todayRevenue = payments.filter((p) => p.date === today).reduce((sum, p) => sum + p.amount, 0);
  const pendingOrders = orders.filter((o) => !["delivered", "cancelled"].includes(o.status));
  const readyOrders = orders.filter((o) => o.status === "ready");
  const pendingPayments = orders.reduce((sum, o) => sum + o.balance, 0);
  const pendingAlterations = alterations.filter((a) => a.status !== "completed");

  // Count garments per stage
  const allGarments = orders.flatMap((o) => o.garments);
  const stageCounts = PIPELINE_STAGES.map((stage) => ({
    ...stage,
    count: allGarments.filter((g) => g.status === stage.key).length,
  }));

  const recentOrders = [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6);

  return (
    <div className="p-4 lg:p-6 space-y-5 max-w-[1400px]">
      {/* Header */}
      <div>
        <h1 className="text-xl lg:text-2xl font-bold text-[var(--foreground)]">Dashboard</h1>
        <p className="text-sm text-[var(--muted-foreground)] mt-0.5">Thursday, 21 August 2026</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        <MetricCard
          label="Today's Orders"
          value={todayOrders.length}
          icon={ShoppingBag}
          onClick={() => onNavigate("orders")}
        />
        <MetricCard
          label="Today's Revenue"
          value={formatCurrency(todayRevenue)}
          icon={IndianRupee}
          accent
          onClick={() => onNavigate("payments")}
        />
        <MetricCard
          label="Pending Orders"
          value={pendingOrders.length}
          icon={Clock}
          onClick={() => onNavigate("orders")}
        />
        <MetricCard
          label="Ready for Pickup"
          value={readyOrders.length}
          icon={CheckCircle}
          onClick={() => onNavigate("orders")}
        />
        <MetricCard
          label="Alterations"
          value={pendingAlterations.length}
          icon={AlertCircle}
          onClick={() => onNavigate("alterations")}
        />
        <MetricCard
          label="Pending Payments"
          value={formatCurrency(pendingPayments)}
          icon={IndianRupee}
          onClick={() => onNavigate("billing")}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Production Pipeline */}
        <Card className="lg:col-span-2" padding="none">
          <div className="px-4 pt-4 pb-3 border-b border-[var(--border)]">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Production Pipeline</h2>
              <button
                onClick={() => onNavigate("production")}
                className="text-xs text-[var(--accent)] hover:underline"
              >
                View All
              </button>
            </div>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-4 lg:grid-cols-7 gap-2">
              {stageCounts.map((stage) => (
                <button
                  key={stage.key}
                  onClick={() => onNavigate("production")}
                  className="flex flex-col items-center gap-2 p-3 rounded-lg bg-[var(--muted)] hover:bg-[var(--border)] transition-colors"
                >
                  <span className={`text-2xl font-bold ${stage.count > 0 ? "text-[var(--foreground)]" : "text-[var(--muted-foreground)]"}`}>
                    {stage.count}
                  </span>
                  <span className="text-[10px] font-medium text-[var(--muted-foreground)] text-center leading-tight">{stage.label}</span>
                </button>
              ))}
            </div>

            {/* Active orders timeline */}
            <div className="mt-4 space-y-2">
              <h3 className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Active Orders</h3>
              {orders.filter(o => !["delivered", "cancelled"].includes(o.status)).map((order) => {
                const customer = customers.find((c) => c.id === order.customerId);
                const stages = ["confirmed", "waiting_cutting", "cutting", "fabric_cut", "stitching", "finishing", "quality_check", "ready"];
                const stageIdx = stages.indexOf(order.status);
                const progress = Math.round(((stageIdx + 1) / stages.length) * 100);
                return (
                  <button
                    key={order.id}
                    onClick={() => onViewOrder(order.id)}
                    className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-[var(--muted)] transition-colors text-left"
                  >
                    <div className="shrink-0">
                      <div className="font-mono text-xs font-medium text-[var(--foreground)]">{order.id}</div>
                      <div className="text-[11px] text-[var(--muted-foreground)]">{customer?.name}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <StatusBadge status={order.status} size="sm" />
                        <span className="text-[11px] text-[var(--muted-foreground)]">Due {formatDateShort(order.deliveryDate)}</span>
                      </div>
                      <div className="h-1 bg-[var(--border)] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[var(--accent)] rounded-full transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Right column */}
        <div className="space-y-4">
          {/* Today's Orders */}
          <Card padding="none">
            <div className="px-4 pt-4 pb-3 border-b border-[var(--border)]">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold">Today's Orders</h2>
                <span className="text-xs font-medium text-[var(--muted-foreground)] bg-[var(--muted)] px-2 py-0.5 rounded-full">
                  {todayOrders.length}
                </span>
              </div>
            </div>
            <div className="p-3 space-y-2">
              {todayOrders.length === 0 ? (
                <p className="text-sm text-[var(--muted-foreground)] text-center py-4">No orders today</p>
              ) : (
                todayOrders.map((order) => {
                  const customer = customers.find((c) => c.id === order.customerId);
                  return (
                    <button
                      key={order.id}
                      onClick={() => onViewOrder(order.id)}
                      className="w-full flex items-start justify-between p-2.5 rounded-lg hover:bg-[var(--muted)] transition-colors text-left"
                    >
                      <div>
                        <div className="text-xs font-mono font-medium">{order.id}</div>
                        <div className="text-xs text-[var(--muted-foreground)]">{customer?.name} · {order.garments.length}g</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-semibold">{formatCurrency(order.total)}</div>
                        {order.balance > 0 && (
                          <div className="text-[10px] text-amber-600">Due {formatCurrency(order.balance)}</div>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </Card>

          {/* Pending Alterations */}
          <Card padding="none">
            <div className="px-4 pt-4 pb-3 border-b border-[var(--border)]">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold">Pending Alterations</h2>
                <button onClick={() => onNavigate("alterations")} className="text-xs text-[var(--accent)] hover:underline">View All</button>
              </div>
            </div>
            <div className="p-3 space-y-2">
              {pendingAlterations.length === 0 ? (
                <p className="text-sm text-[var(--muted-foreground)] text-center py-4">All clear!</p>
              ) : (
                pendingAlterations.slice(0, 3).map((alt) => {
                  const customer = customers.find((c) => c.id === alt.customerId);
                  return (
                    <div key={alt.id} className="p-2.5 rounded-lg bg-[var(--muted)]">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-medium">{alt.id}</span>
                        <StatusBadge status={alt.status} size="sm" />
                      </div>
                      <div className="text-[11px] text-[var(--muted-foreground)] mt-0.5">{customer?.name} · {alt.issue}</div>
                    </div>
                  );
                })
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Recent Orders Table (desktop) */}
      <Card padding="none" className="hidden lg:block">
        <div className="px-5 py-3 border-b border-[var(--border)] flex items-center justify-between">
          <h2 className="text-sm font-semibold">Recent Orders</h2>
          <button onClick={() => onNavigate("orders")} className="text-xs text-[var(--accent)] hover:underline">View All Orders</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--muted)]">
                <th className="text-left px-5 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Order</th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Customer</th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Garments</th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Amount</th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Due</th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Delivery</th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => {
                const customer = customers.find((c) => c.id === order.customerId);
                return (
                  <tr
                    key={order.id}
                    onClick={() => onViewOrder(order.id)}
                    className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--muted)] cursor-pointer transition-colors"
                  >
                    <td className="px-5 py-3 font-mono text-xs font-medium text-[var(--foreground)]">{order.id}</td>
                    <td className="px-3 py-3 text-sm font-medium">{customer?.name}</td>
                    <td className="px-3 py-3 text-sm text-[var(--muted-foreground)]">
                      {order.garments.length} {order.garments.length === 1 ? "garment" : "garments"}
                    </td>
                    <td className="px-3 py-3 text-sm font-semibold">{formatCurrency(order.total)}</td>
                    <td className="px-3 py-3 text-sm">
                      {order.balance > 0 ? (
                        <span className="text-amber-600 font-medium">{formatCurrency(order.balance)}</span>
                      ) : (
                        <span className="text-green-600 font-medium">Paid</span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-sm text-[var(--muted-foreground)]">{formatDateShort(order.deliveryDate)}</td>
                    <td className="px-3 py-3"><StatusBadge status={order.status} size="sm" /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

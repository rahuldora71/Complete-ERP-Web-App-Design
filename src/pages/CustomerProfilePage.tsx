import { useState } from "react";
import { ArrowLeft, Phone, Mail, MapPin, Plus, Edit2, Calendar, Ruler, ShoppingBag, CreditCard } from "lucide-react";
import { customers, orders, measurements, payments, alterations } from "../data/mock";
import { formatCurrency, formatDate, formatDateShort } from "../lib/utils";
import StatusBadge from "../components/ui/StatusBadge";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { cn } from "../lib/utils";

interface CustomerProfilePageProps {
  customerId: string;
  onBack: () => void;
  onCreateOrder: (customerId: string) => void;
  onViewOrder: (orderId: string) => void;
}

const TABS = ["Overview", "Measurements", "Orders", "Payments", "Alterations"] as const;

export default function CustomerProfilePage({ customerId, onBack, onCreateOrder, onViewOrder }: CustomerProfilePageProps) {
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>("Overview");
  const customer = customers.find((c) => c.id === customerId)!;
  const customerOrders = orders.filter((o) => o.customerId === customerId);
  const customerMeasurements = measurements.filter((m) => m.customerId === customerId);
  const customerPayments = payments.filter((p) => p.customerId === customerId);
  const customerAlterations = alterations.filter((a) => a.customerId === customerId);
  const latestMeasurement = customerMeasurements.sort((a, b) => b.takenAt.localeCompare(a.takenAt))[0];

  if (!customer) return null;

  return (
    <div className="p-4 lg:p-6 space-y-5 max-w-[1000px]">
      {/* Back + header */}
      <div>
        <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-3 transition-colors">
          <ArrowLeft size={14} />
          Back to Customers
        </button>

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="size-14 rounded-full bg-[var(--primary)] text-white flex items-center justify-center text-xl font-bold">
              {customer.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-xl font-bold">{customer.name}</h1>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <span className="font-mono text-xs font-medium text-[var(--accent)]">{customer.code}</span>
                <span className="flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
                  <Phone size={11} />{customer.phone}
                </span>
                {customer.email && (
                  <span className="flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
                    <Mail size={11} />{customer.email}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => {}}>
              <Edit2 size={12} /> Edit
            </Button>
            <Button variant="accent" size="sm" onClick={() => onCreateOrder(customerId)}>
              <Plus size={12} /> New Order
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b border-[var(--border)] overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors",
              activeTab === tab
                ? "border-[var(--accent)] text-[var(--foreground)]"
                : "border-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "Overview" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Card className="flex flex-col gap-1">
            <span className="text-xs text-[var(--muted-foreground)]">Total Orders</span>
            <span className="text-2xl font-bold">{customer.totalOrders}</span>
          </Card>
          <Card className="flex flex-col gap-1">
            <span className="text-xs text-[var(--muted-foreground)]">Total Spent</span>
            <span className="text-2xl font-bold text-[var(--accent)]">{formatCurrency(customer.totalSpent)}</span>
          </Card>
          <Card className="flex flex-col gap-1">
            <span className="text-xs text-[var(--muted-foreground)]">Current Balance</span>
            <span className={`text-2xl font-bold ${customer.balance > 0 ? "text-amber-600" : "text-green-600"}`}>
              {customer.balance > 0 ? formatCurrency(customer.balance) : "Clear"}
            </span>
          </Card>
          <Card className="flex flex-col gap-1">
            <span className="text-xs text-[var(--muted-foreground)]">Last Order</span>
            <span className="text-lg font-bold">
              {customer.lastOrderDate ? formatDateShort(customer.lastOrderDate) : "—"}
            </span>
          </Card>

          {/* Order timeline */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Card>
              <h3 className="text-sm font-semibold mb-3">Order History</h3>
              <div className="space-y-3">
                {customerOrders.map((order) => (
                  <button
                    key={order.id}
                    onClick={() => onViewOrder(order.id)}
                    className="w-full flex items-center justify-between p-3 rounded-lg bg-[var(--muted)] hover:bg-[var(--border)] transition-colors text-left"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold">{order.id}</span>
                        <StatusBadge status={order.status} size="sm" />
                      </div>
                      <div className="text-xs text-[var(--muted-foreground)] mt-1">
                        {order.garments.length} garments · Created {formatDateShort(order.createdAt)} · Due {formatDateShort(order.deliveryDate)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold">{formatCurrency(order.total)}</div>
                      {order.balance > 0 && <div className="text-xs text-amber-600">Due {formatCurrency(order.balance)}</div>}
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {activeTab === "Measurements" && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <p className="text-sm text-[var(--muted-foreground)]">{customerMeasurements.length} measurement records — never overwritten</p>
            <Button variant="accent" size="sm" onClick={() => {}}>
              <Plus size={12} /> New Measurement
            </Button>
          </div>
          {customerMeasurements.sort((a, b) => b.takenAt.localeCompare(a.takenAt)).map((m) => (
            <Card key={m.id}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">{m.id}</span>
                  <div className="text-xs text-[var(--muted-foreground)] mt-0.5">
                    {formatDate(m.takenAt)} · Taken by {m.takenBy}
                  </div>
                </div>
                {m.id === latestMeasurement?.id && (
                  <span className="text-[10px] font-semibold bg-green-100 text-green-700 px-2 py-0.5 rounded-full border border-green-200">LATEST</span>
                )}
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-2">
                {Object.entries(m.measurements).filter(([, v]) => v !== undefined).map(([key, value]) => (
                  <div key={key}>
                    <div className="text-[10px] text-[var(--muted-foreground)] uppercase">{key.replace(/([A-Z])/g, " $1").trim()}</div>
                    <div className="text-sm font-semibold">{value}" {m.unit}</div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === "Orders" && (
        <div className="space-y-3">
          {customerOrders.map((order) => (
            <Card key={order.id}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold">{order.id}</span>
                    <StatusBadge status={order.status} />
                  </div>
                  <div className="text-xs text-[var(--muted-foreground)] mt-1">
                    Created {formatDate(order.createdAt)} · Delivery {formatDate(order.deliveryDate)}
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => onViewOrder(order.id)}>View</Button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {order.garments.map((g) => (
                  <div key={g.id} className="flex items-center gap-1.5 px-2 py-1 rounded bg-[var(--muted)] text-xs">
                    <StatusBadge status={g.status} size="sm" />
                    <span>{g.type}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-[var(--border)] flex justify-between text-sm">
                <span className="text-[var(--muted-foreground)]">Total: <strong>{formatCurrency(order.total)}</strong></span>
                {order.balance > 0 ? (
                  <span className="text-amber-600 font-medium">Due: {formatCurrency(order.balance)}</span>
                ) : (
                  <span className="text-green-600 font-medium">Fully Paid</span>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === "Payments" && (
        <Card padding="none">
          <div className="divide-y divide-[var(--border)]">
            {customerPayments.map((p) => (
              <div key={p.id} className="flex items-center justify-between px-4 py-3">
                <div>
                  <div className="text-xs font-mono font-medium text-[var(--muted-foreground)]">{p.id}</div>
                  <div className="text-sm font-medium">{formatDate(p.date)}</div>
                  <div className="text-xs text-[var(--muted-foreground)]">{p.orderId} · {p.method.toUpperCase()}</div>
                </div>
                <span className="text-sm font-semibold text-green-600">+{formatCurrency(p.amount)}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === "Alterations" && (
        <div className="space-y-3">
          {customerAlterations.map((alt) => (
            <Card key={alt.id}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold">{alt.id}</span>
                <StatusBadge status={alt.status} />
              </div>
              <div className="mt-2 text-sm font-medium">{alt.issue}</div>
              {alt.field && (
                <div className="mt-1 text-xs text-[var(--muted-foreground)]">
                  {alt.field}: {alt.oldValue} → {alt.adjustment} → {alt.newValue}
                </div>
              )}
              <div className="mt-1 text-xs text-[var(--muted-foreground)]">{alt.orderId} · {formatDate(alt.createdAt)}</div>
            </Card>
          ))}
          {customerAlterations.length === 0 && (
            <p className="text-sm text-[var(--muted-foreground)] text-center py-8">No alterations recorded.</p>
          )}
        </div>
      )}
    </div>
  );
}

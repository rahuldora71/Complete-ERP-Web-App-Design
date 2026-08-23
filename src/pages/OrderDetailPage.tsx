import { useState } from "react";
import { ArrowLeft, Plus, CreditCard, Printer, CheckCircle, Circle, AlertCircle } from "lucide-react";
import { orders, customers, fabricSamples, workers, payments } from "../data/mock";
import { formatCurrency, formatDate, formatDateShort } from "../lib/utils";
import StatusBadge from "../components/ui/StatusBadge";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { cn } from "../lib/utils";
import { PRODUCTION_STAGES, STATUS_LABELS } from "../data/mock";

interface OrderDetailPageProps {
  orderId: string;
  onBack: () => void;
  onViewCustomer: (customerId: string) => void;
}

export default function OrderDetailPage({ orderId, onBack, onViewCustomer }: OrderDetailPageProps) {
  const order = orders.find((o) => o.id === orderId)!;
  const customer = customers.find((c) => c.id === order?.customerId)!;
  const orderPayments = payments.filter((p) => p.orderId === orderId);
  const [showPayDialog, setShowPayDialog] = useState(false);
  const [payAmount, setPayAmount] = useState("");
  const [payMethod, setPayMethod] = useState("upi");

  if (!order) return null;

  const timelineStages = [
    "confirmed", "waiting_cutting", "cutting", "fabric_cut",
    "stitching", "finishing", "quality_check", "ready", "delivered"
  ];

  const currentStageIdx = timelineStages.indexOf(order.status);

  return (
    <div className="p-4 lg:p-6 space-y-5 max-w-[1200px]">
      {/* Back */}
      <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
        <ArrowLeft size={14} /> Back to Orders
      </button>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-xl font-bold font-mono">{order.id}</h1>
            <StatusBadge status={order.status} />
          </div>
          <div className="mt-1 flex items-center gap-3 flex-wrap">
            <button
              onClick={() => onViewCustomer(order.customerId)}
              className="text-sm font-medium text-[var(--accent)] hover:underline"
            >
              {customer.name}
            </button>
            <span className="text-xs text-[var(--muted-foreground)]">
              Created {formatDate(order.createdAt)}
            </span>
            <span className="text-xs font-medium bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200">
              Delivery: {formatDateShort(order.deliveryDate)}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Printer size={12} /> Invoice</Button>
          {order.balance > 0 && (
            <Button variant="accent" size="sm" onClick={() => setShowPayDialog(true)}>
              <CreditCard size={12} /> Add Payment
            </Button>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Left: Garments */}
        <div className="lg:col-span-2 space-y-4">
          {/* Production Timeline */}
          <Card>
            <h3 className="text-sm font-semibold mb-4">Production Timeline</h3>
            <div className="relative">
              <div className="flex items-start gap-0 overflow-x-auto pb-2">
                {timelineStages.map((stage, idx) => {
                  const isCompleted = idx < currentStageIdx;
                  const isCurrent = idx === currentStageIdx;
                  const isPending = idx > currentStageIdx;
                  return (
                    <div key={stage} className="flex items-center shrink-0">
                      <div className="flex flex-col items-center gap-1.5 min-w-[72px]">
                        <div className={cn(
                          "size-7 rounded-full flex items-center justify-center border-2 text-xs font-bold",
                          isCompleted && "bg-green-500 border-green-500 text-white",
                          isCurrent && "bg-[var(--accent)] border-[var(--accent)] text-white",
                          isPending && "bg-[var(--muted)] border-[var(--border)] text-[var(--muted-foreground)]"
                        )}>
                          {isCompleted ? "✓" : idx + 1}
                        </div>
                        <span className={cn(
                          "text-[9px] font-medium text-center leading-tight",
                          isCurrent ? "text-[var(--accent)]" : isPending ? "text-[var(--muted-foreground)]" : "text-green-600"
                        )}>
                          {STATUS_LABELS[stage]}
                        </span>
                      </div>
                      {idx < timelineStages.length - 1 && (
                        <div className={cn("h-0.5 w-4 mb-5 shrink-0", isCompleted ? "bg-green-400" : "bg-[var(--border)]")} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Garment Cards */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">
              Garments ({order.garments.length})
            </h3>
            {order.garments.map((garment) => {
              const sample = fabricSamples.find((f) => f.id === garment.fabricSampleId);
              const worker = workers.find((w) => w.id === garment.workerAssigned);
              return (
                <Card key={garment.id}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs font-bold text-[var(--muted-foreground)]">{garment.id}</span>
                        <span className="text-sm font-semibold">{garment.type} #{garment.garmentNumber.toString().padStart(2, "0")}</span>
                        <StatusBadge status={garment.status} size="sm" />
                      </div>
                      <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                        <span className="text-xs font-mono text-[var(--accent)] font-medium">{garment.fabricSampleId}</span>
                        {sample?.color && <span className="text-xs text-[var(--muted-foreground)]">{sample.color}</span>}
                        <span className="text-sm font-semibold">{formatCurrency(garment.price)}</span>
                      </div>
                      {worker && (
                        <div className="mt-1 text-xs text-[var(--muted-foreground)]">
                          Worker: <span className="font-medium text-[var(--foreground)]">{worker.name}</span>
                        </div>
                      )}
                      {garment.instructions && (
                        <div className="mt-1 text-xs text-amber-700 bg-amber-50 border border-amber-200 px-2 py-1 rounded">
                          {garment.instructions}
                        </div>
                      )}
                    </div>
                  </div>
                  {/* Measurements */}
                  <div className="mt-3 pt-3 border-t border-[var(--border)]">
                    <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--muted-foreground)] mb-2">Measurements</div>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-x-4 gap-y-1.5">
                      {Object.entries(garment.measurements).filter(([k, v]) => v !== undefined && !["baseFrom", "adjustments"].includes(k)).map(([key, value]) => (
                        <div key={key}>
                          <div className="text-[9px] uppercase text-[var(--muted-foreground)]">{key.replace(/([A-Z])/g, " $1").trim()}</div>
                          <div className="text-sm font-semibold">{value}{garment.unit === "inch" ? '"' : "cm"}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Right: Summary */}
        <div className="space-y-4">
          {/* Billing Summary */}
          <Card>
            <h3 className="text-sm font-semibold mb-3">Billing Summary</h3>
            <div className="space-y-2 text-sm">
              {order.garments.map((g) => (
                <div key={g.id} className="flex justify-between">
                  <span className="text-[var(--muted-foreground)]">{g.type} #{g.garmentNumber}</span>
                  <span>{formatCurrency(g.price)}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-[var(--border)]">
                <div className="flex justify-between text-[var(--muted-foreground)]">
                  <span>Subtotal</span>
                  <span>{formatCurrency(order.subtotal)}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-{formatCurrency(order.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold mt-1 text-base">
                  <span>Grand Total</span>
                  <span>{formatCurrency(order.total)}</span>
                </div>
              </div>
              <div className="pt-2 border-t border-[var(--border)] space-y-1.5">
                <div className="flex justify-between text-green-600">
                  <span>Paid</span>
                  <span className="font-medium">{formatCurrency(order.paid)}</span>
                </div>
                <div className={cn("flex justify-between font-semibold", order.balance > 0 ? "text-amber-600" : "text-green-600")}>
                  <span>Balance</span>
                  <span>{order.balance > 0 ? formatCurrency(order.balance) : "Clear"}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Payment History */}
          <Card>
            <h3 className="text-sm font-semibold mb-3">Payment History</h3>
            <div className="space-y-2">
              {orderPayments.map((p) => (
                <div key={p.id} className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium">{formatDateShort(p.date)}</div>
                    <div className="text-[10px] text-[var(--muted-foreground)] uppercase">{p.method.replace("_", " ")}</div>
                  </div>
                  <span className="text-sm font-semibold text-green-600">+{formatCurrency(p.amount)}</span>
                </div>
              ))}
              {orderPayments.length === 0 && (
                <p className="text-xs text-[var(--muted-foreground)]">No payments yet</p>
              )}
              {order.balance === 0 && (
                <div className="mt-2 pt-2 border-t border-[var(--border)] flex items-center gap-1.5 text-green-600 text-sm font-semibold">
                  <CheckCircle size={14} /> Fully Paid
                </div>
              )}
            </div>
          </Card>

          {/* Fabric Samples */}
          <Card>
            <h3 className="text-sm font-semibold mb-3">Fabric Samples</h3>
            <div className="space-y-2">
              {[...new Set(order.garments.map((g) => g.fabricSampleId))].map((sampleId) => {
                const sample = fabricSamples.find((f) => f.id === sampleId);
                const garmentCount = order.garments.filter((g) => g.fabricSampleId === sampleId).length;
                return (
                  <div key={sampleId} className="p-2.5 rounded bg-[var(--muted)] border border-[var(--border)]">
                    <div className="font-mono text-xs font-bold text-[var(--accent)]">{sampleId}</div>
                    {sample && (
                      <>
                        <div className="text-xs text-[var(--muted-foreground)] mt-0.5">
                          Book {sample.bookNumber} · Page {sample.pageNumber}
                        </div>
                        {sample.color && <div className="text-xs text-[var(--muted-foreground)]">{sample.color}</div>}
                      </>
                    )}
                    <div className="text-[10px] text-[var(--muted-foreground)] mt-1">{garmentCount} garment{garmentCount > 1 ? "s" : ""}</div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Payment Dialog */}
      {showPayDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowPayDialog(false)} />
          <div className="relative bg-[var(--card)] rounded-[var(--radius-lg)] border border-[var(--border)] p-6 w-full max-w-sm shadow-xl">
            <h2 className="text-base font-semibold mb-1">Add Payment</h2>
            <p className="text-xs text-[var(--muted-foreground)] mb-4">Balance due: {formatCurrency(order.balance)}</p>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Amount (₹)</label>
                <input
                  type="number"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  placeholder={order.balance.toString()}
                  className="mt-1 w-full h-10 px-3 rounded border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Method</label>
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value)}
                  className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none"
                >
                  {["cash", "upi", "card", "bank_transfer", "other"].map((m) => (
                    <option key={m} value={m}>{m.replace("_", " ").toUpperCase()}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <Button variant="outline" size="sm" className="flex-1" onClick={() => setShowPayDialog(false)}>Cancel</Button>
              <Button variant="accent" size="sm" className="flex-1" onClick={() => setShowPayDialog(false)}>
                Record Payment
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import { ArrowLeft, Search, Plus, Trash2, ChevronRight, ChevronLeft, Check } from "lucide-react";
import { customers, measurements, fabricSamples, services, garmentTypes } from "../data/mock";
import { formatCurrency } from "../lib/utils";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { Card } from "../components/ui/Card";
import { cn } from "../lib/utils";
import { useToast } from "../components/ui/Toast";
import type { Customer } from "../types";

interface CreateOrderPageProps {
  onBack: () => void;
  onOrderCreated: (orderId: string) => void;
  preselectedCustomerId?: string;
}

interface GarmentDraft {
  id: string;
  type: string;
  fabricSample: string;
  bookNumber: string;
  pageNumber: string;
  price: number;
  measurements: Record<string, number>;
  instructions: string;
}

const STEPS = ["Customer", "Fabric & Garments", "Measurements", "Billing", "Confirm"];

export default function CreateOrderPage({ onBack, onOrderCreated, preselectedCustomerId }: CreateOrderPageProps) {
  const { toast } = useToast();
  const [step, setStep] = useState(preselectedCustomerId ? 1 : 0);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    preselectedCustomerId ? customers.find((c) => c.id === preselectedCustomerId) || null : null
  );
  const [customerSearch, setCustomerSearch] = useState(
    selectedCustomer?.name || ""
  );
  const [garments, setGarments] = useState<GarmentDraft[]>([
    { id: "g1", type: "Shirt", fabricSample: "FS-004826", bookNumber: "01", pageNumber: "4826", price: 850, measurements: {}, instructions: "" }
  ]);
  const [discount, setDiscount] = useState(0);
  const [advance, setAdvance] = useState(0);
  const [payMethod, setPayMethod] = useState("upi");
  const [deliveryDate, setDeliveryDate] = useState("2026-08-30");
  const [activeGarmentIdx, setActiveGarmentIdx] = useState(0);

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    c.phone.includes(customerSearch)
  );

  const subtotal = garments.reduce((s, g) => s + g.price, 0);
  const total = subtotal - discount;
  const balance = total - advance;

  const addGarment = () => {
    const next = garments.length + 1;
    setGarments([...garments, {
      id: `g${next}`, type: "Shirt", fabricSample: `FS-00482${5 + next}`,
      bookNumber: "01", pageNumber: `482${5 + next}`, price: 850, measurements: {}, instructions: ""
    }]);
    setActiveGarmentIdx(garments.length);
  };

  const removeGarment = (idx: number) => {
    if (garments.length <= 1) return;
    const newGarments = garments.filter((_, i) => i !== idx);
    setGarments(newGarments);
    setActiveGarmentIdx(Math.min(activeGarmentIdx, newGarments.length - 1));
  };

  const updateGarment = (idx: number, field: keyof GarmentDraft, value: any) => {
    setGarments((prev) => prev.map((g, i) => i === idx ? { ...g, [field]: value } : g));
  };

  const latestMeasurement = selectedCustomer
    ? measurements.filter((m) => m.customerId === selectedCustomer.id).sort((a, b) => b.takenAt.localeCompare(a.takenAt))[0]
    : null;

  const handleConfirm = () => {
    const newId = "SFF-001030";
    toast("Order created successfully.");
    onOrderCreated(newId);
  };

  const UPPER_FIELDS = ["chest", "shoulder", "sleeveLength", "shirtLength", "waist", "hip", "neck", "armLength", "bicep"];
  const LOWER_FIELDS = ["pantWaist", "pantLength", "inseam", "thigh", "knee", "bottomOpening", "rise"];

  return (
    <div className="p-4 lg:p-6 space-y-5 max-w-[1000px]">
      <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
        <ArrowLeft size={14} /> Back
      </button>

      <div>
        <h1 className="text-xl font-bold">Create New Order</h1>
        {selectedCustomer && (
          <p className="text-sm text-[var(--muted-foreground)] mt-0.5">For {selectedCustomer.name} · {selectedCustomer.code}</p>
        )}
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-0 overflow-x-auto pb-1">
        {STEPS.map((s, idx) => (
          <div key={s} className="flex items-center shrink-0">
            <button
              onClick={() => idx < step && setStep(idx)}
              className={cn("flex items-center gap-2 text-xs font-medium", idx < step && "cursor-pointer")}
            >
              <div className={cn(
                "size-6 rounded-full flex items-center justify-center text-xs font-bold border-2",
                idx < step && "bg-green-500 border-green-500 text-white",
                idx === step && "bg-[var(--accent)] border-[var(--accent)] text-white",
                idx > step && "bg-[var(--muted)] border-[var(--border)] text-[var(--muted-foreground)]"
              )}>
                {idx < step ? <Check size={12} /> : idx + 1}
              </div>
              <span className={cn(
                "hidden sm:block",
                idx === step ? "text-[var(--foreground)] font-semibold" : "text-[var(--muted-foreground)]"
              )}>
                {s}
              </span>
            </button>
            {idx < STEPS.length - 1 && (
              <div className={cn("h-px w-6 mx-2", idx < step ? "bg-green-400" : "bg-[var(--border)]")} />
            )}
          </div>
        ))}
      </div>

      {/* Step 0: Customer */}
      {step === 0 && (
        <Card>
          <h2 className="text-sm font-semibold mb-3">Select Customer</h2>
          <div className="relative mb-3">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
            <input
              value={customerSearch}
              onChange={(e) => setCustomerSearch(e.target.value)}
              autoFocus
              placeholder="Search by name or phone..."
              className="w-full h-9 pl-8 pr-3 rounded border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
            />
          </div>
          <div className="space-y-1.5 max-h-64 overflow-y-auto">
            {filteredCustomers.slice(0, 6).map((c) => (
              <button
                key={c.id}
                onClick={() => { setSelectedCustomer(c); setStep(1); }}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2.5 rounded-lg border text-left transition-colors",
                  selectedCustomer?.id === c.id
                    ? "border-[var(--accent)] bg-[var(--accent)]/5"
                    : "border-[var(--border)] hover:bg-[var(--muted)]"
                )}
              >
                <div>
                  <div className="text-sm font-medium">{c.name}</div>
                  <div className="text-xs text-[var(--muted-foreground)]">{c.phone} · {c.code}</div>
                </div>
                <ChevronRight size={14} className="text-[var(--muted-foreground)]" />
              </button>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-[var(--border)]">
            <Button variant="outline" size="sm" onClick={() => {}}>
              <Plus size={12} /> Create New Customer
            </Button>
          </div>
        </Card>
      )}

      {/* Step 1: Fabric & Garments */}
      {step === 1 && (
        <div className="space-y-4">
          {/* Garment tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {garments.map((g, idx) => (
              <button
                key={g.id}
                onClick={() => setActiveGarmentIdx(idx)}
                className={cn(
                  "flex items-center gap-1.5 h-8 px-3 text-xs font-medium rounded-full border whitespace-nowrap transition-colors",
                  activeGarmentIdx === idx
                    ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                    : "border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--muted)]"
                )}
              >
                #{idx + 1} {g.type}
              </button>
            ))}
            <button
              onClick={addGarment}
              className="flex items-center gap-1 h-8 px-3 text-xs font-medium rounded-full border border-dashed border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--muted)] whitespace-nowrap"
            >
              <Plus size={12} /> Add
            </button>
          </div>

          {garments.map((garment, idx) => (
            <Card key={garment.id} className={idx !== activeGarmentIdx ? "hidden" : ""}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold">Garment #{idx + 1}</span>
                {garments.length > 1 && (
                  <button onClick={() => removeGarment(idx)} className="text-[var(--destructive)] hover:opacity-70">
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[var(--muted-foreground)]">Garment Type</label>
                  <select
                    value={garment.type}
                    onChange={(e) => updateGarment(idx, "type", e.target.value)}
                    className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                  >
                    {garmentTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-[var(--muted-foreground)]">Price (₹)</label>
                  <input
                    type="number"
                    value={garment.price}
                    onChange={(e) => updateGarment(idx, "price", Number(e.target.value))}
                    className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                  />
                </div>
              </div>
              {/* Fabric Sample */}
              <div className="mt-4 p-3 rounded-lg border border-[var(--border)] bg-[var(--muted)]">
                <div className="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)] mb-2">Fabric Sample</div>
                <div className="text-center py-2 border border-[var(--border)] rounded bg-[var(--card)] mb-3 font-mono text-sm font-bold text-[var(--accent)]">
                  SARPANCH FASHION FAB<br />
                  <span className="text-lg">{garment.fabricSample}</span><br />
                  <span className="text-xs font-normal text-[var(--muted-foreground)]">BOOK: {garment.bookNumber} · PAGE: {garment.pageNumber}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] text-[var(--muted-foreground)]">Sample ID</label>
                    <input
                      value={garment.fabricSample}
                      onChange={(e) => updateGarment(idx, "fabricSample", e.target.value)}
                      className="mt-0.5 w-full h-8 px-2 rounded border border-[var(--border)] bg-[var(--card)] text-xs font-mono focus:outline-none focus:ring-1 focus:ring-[var(--ring)]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-[var(--muted-foreground)]">Book #</label>
                    <input
                      value={garment.bookNumber}
                      onChange={(e) => updateGarment(idx, "bookNumber", e.target.value)}
                      className="mt-0.5 w-full h-8 px-2 rounded border border-[var(--border)] bg-[var(--card)] text-xs focus:outline-none focus:ring-1 focus:ring-[var(--ring)]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-[var(--muted-foreground)]">Page #</label>
                    <input
                      value={garment.pageNumber}
                      onChange={(e) => updateGarment(idx, "pageNumber", e.target.value)}
                      className="mt-0.5 w-full h-8 px-2 rounded border border-[var(--border)] bg-[var(--card)] text-xs focus:outline-none focus:ring-1 focus:ring-[var(--ring)]"
                    />
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Instructions / Notes</label>
                <input
                  value={garment.instructions}
                  onChange={(e) => updateGarment(idx, "instructions", e.target.value)}
                  placeholder="e.g. Regular fit, +2&quot; length"
                  className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                />
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Step 2: Measurements */}
      {step === 2 && (
        <div className="space-y-4">
          {garments.map((garment, gIdx) => (
            <Card key={garment.id}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold">#{gIdx + 1} {garment.type} Measurements</span>
                {latestMeasurement && (
                  <button
                    onClick={() => {
                      const ms = latestMeasurement.measurements as any;
                      updateGarment(gIdx, "measurements", { ...ms });
                    }}
                    className="text-xs text-[var(--accent)] hover:underline"
                  >
                    Copy from Latest
                  </button>
                )}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--muted-foreground)] mb-2">Upper Body</div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-4">
                {UPPER_FIELDS.map((field) => (
                  <div key={field}>
                    <label className="text-[10px] text-[var(--muted-foreground)] capitalize">{field.replace(/([A-Z])/g, " $1")}</label>
                    <div className="flex items-center mt-0.5">
                      <input
                        type="number"
                        step="0.5"
                        value={garment.measurements[field] || ""}
                        onChange={(e) => updateGarment(gIdx, "measurements", { ...garment.measurements, [field]: Number(e.target.value) })}
                        className="w-full h-9 px-2 rounded-l border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none focus:ring-1 focus:ring-[var(--ring)]"
                      />
                      <span className="h-9 px-2 flex items-center text-xs text-[var(--muted-foreground)] border border-l-0 border-[var(--border)] rounded-r bg-[var(--muted)]">&quot;</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--muted-foreground)] mb-2">Lower Body</div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {LOWER_FIELDS.map((field) => (
                  <div key={field}>
                    <label className="text-[10px] text-[var(--muted-foreground)] capitalize">{field.replace(/([A-Z])/g, " $1")}</label>
                    <div className="flex items-center mt-0.5">
                      <input
                        type="number"
                        step="0.5"
                        value={garment.measurements[field] || ""}
                        onChange={(e) => updateGarment(gIdx, "measurements", { ...garment.measurements, [field]: Number(e.target.value) })}
                        className="w-full h-9 px-2 rounded-l border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none focus:ring-1 focus:ring-[var(--ring)]"
                      />
                      <span className="h-9 px-2 flex items-center text-xs text-[var(--muted-foreground)] border border-l-0 border-[var(--border)] rounded-r bg-[var(--muted)]">&quot;</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Step 3: Billing */}
      {step === 3 && (
        <div className="grid sm:grid-cols-2 gap-5">
          <Card>
            <h2 className="text-sm font-semibold mb-3">Order Summary</h2>
            <div className="space-y-1.5 text-sm">
              {garments.map((g, i) => (
                <div key={g.id} className="flex justify-between">
                  <span className="text-[var(--muted-foreground)]">#{i + 1} {g.type}</span>
                  <span>{formatCurrency(g.price)}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-[var(--border)] flex justify-between text-[var(--muted-foreground)]">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
            </div>
            <div className="mt-3 space-y-2">
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Discount (₹)</label>
                <input type="number" value={discount} onChange={(e) => setDiscount(Number(e.target.value))}
                  className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" />
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-[var(--border)] flex justify-between font-bold text-base">
              <span>Grand Total</span>
              <span className="text-[var(--accent)]">{formatCurrency(total)}</span>
            </div>
          </Card>
          <Card>
            <h2 className="text-sm font-semibold mb-3">Advance Payment</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Advance Amount (₹)</label>
                <input type="number" value={advance} onChange={(e) => setAdvance(Number(e.target.value))}
                  className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" />
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Payment Method</label>
                <select value={payMethod} onChange={(e) => setPayMethod(e.target.value)}
                  className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none">
                  {["cash", "upi", "card", "bank_transfer"].map((m) => <option key={m} value={m}>{m.replace("_", " ").toUpperCase()}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Delivery Date</label>
                <input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)}
                  className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" />
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border)] space-y-1 text-sm">
              <div className="flex justify-between text-green-600">
                <span>Advance</span>
                <span className="font-medium">{formatCurrency(advance)}</span>
              </div>
              <div className={cn("flex justify-between font-semibold", balance > 0 ? "text-amber-600" : "text-green-600")}>
                <span>Balance Due</span>
                <span>{balance > 0 ? formatCurrency(balance) : "Clear"}</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Step 4: Confirm */}
      {step === 4 && (
        <Card>
          <h2 className="text-base font-semibold mb-4">Order Confirmation</h2>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="space-y-3">
              <div>
                <div className="text-xs text-[var(--muted-foreground)] uppercase tracking-wide mb-1">Customer</div>
                <div className="font-semibold">{selectedCustomer?.name}</div>
                <div className="text-xs text-[var(--muted-foreground)]">{selectedCustomer?.code} · {selectedCustomer?.phone}</div>
              </div>
              <div>
                <div className="text-xs text-[var(--muted-foreground)] uppercase tracking-wide mb-1">Garments</div>
                {garments.map((g, i) => (
                  <div key={g.id} className="flex justify-between py-0.5">
                    <span>{g.type} #{i + 1}</span>
                    <span className="font-medium">{formatCurrency(g.price)}</span>
                  </div>
                ))}
              </div>
              <div>
                <div className="text-xs text-[var(--muted-foreground)] uppercase tracking-wide mb-1">Fabric Samples</div>
                {garments.map((g, i) => (
                  <div key={g.id} className="font-mono text-xs text-[var(--accent)]">{g.fabricSample}</div>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <div className="text-xs text-[var(--muted-foreground)] uppercase tracking-wide mb-1">Billing</div>
                <div className="space-y-0.5">
                  <div className="flex justify-between"><span className="text-[var(--muted-foreground)]">Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
                  {discount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-{formatCurrency(discount)}</span></div>}
                  <div className="flex justify-between font-bold text-base"><span>Total</span><span className="text-[var(--accent)]">{formatCurrency(total)}</span></div>
                  <div className="flex justify-between text-green-600"><span>Advance</span><span>{formatCurrency(advance)}</span></div>
                  <div className={cn("flex justify-between font-semibold", balance > 0 ? "text-amber-600" : "text-green-600")}>
                    <span>Due</span><span>{balance > 0 ? formatCurrency(balance) : "Clear"}</span>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-xs text-[var(--muted-foreground)] uppercase tracking-wide mb-1">Delivery</div>
                <div className="font-medium">{deliveryDate}</div>
              </div>
            </div>
          </div>
          <div className="mt-5">
            <Button variant="accent" size="lg" className="w-full" onClick={handleConfirm}>
              <Check size={16} /> Confirm Order
            </Button>
          </div>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-2 sticky bottom-16 lg:bottom-0 pb-4 bg-[var(--background)]">
        <Button variant="outline" onClick={() => step > 0 ? setStep(step - 1) : onBack()}>
          <ChevronLeft size={14} />
          {step === 0 ? "Cancel" : "Back"}
        </Button>
        {step < STEPS.length - 1 && (
          <Button
            variant="accent"
            onClick={() => setStep(step + 1)}
            disabled={step === 0 && !selectedCustomer}
          >
            Next
            <ChevronRight size={14} />
          </Button>
        )}
      </div>
    </div>
  );
}

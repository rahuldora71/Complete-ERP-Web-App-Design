import { useState } from "react";
import { Plus, Edit2, Tag } from "lucide-react";
import { services } from "../data/mock";
import { formatCurrency } from "../lib/utils";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { cn } from "../lib/utils";
import { useToast } from "../components/ui/Toast";

export default function ServicesPage() {
  const { toast } = useToast();
  const [showDialog, setShowDialog] = useState(false);
  const [editService, setEditService] = useState<any>(null);

  const categories = [...new Set(services.map(s => s.category))];

  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-[800px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Services & Pricing</h1>
          <p className="text-sm text-[var(--muted-foreground)]">
            Changing prices does not affect existing orders.
          </p>
        </div>
        <Button variant="accent" size="sm" onClick={() => { setEditService(null); setShowDialog(true); }}>
          <Plus size={14} /> Add Service
        </Button>
      </div>

      {categories.map((category) => (
        <div key={category}>
          <h2 className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide mb-2">{category}</h2>
          <Card padding="none">
            <div className="divide-y divide-[var(--border)]">
              {services.filter(s => s.category === category).map((service) => (
                <div key={service.id} className="flex items-center justify-between px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded bg-[var(--muted)] flex items-center justify-center">
                      <Tag size={14} className="text-[var(--muted-foreground)]" />
                    </div>
                    <div>
                      <div className={cn("text-sm font-medium", !service.active && "line-through text-[var(--muted-foreground)]")}>
                        {service.name}
                      </div>
                      {!service.active && <span className="text-[10px] text-[var(--muted-foreground)]">Disabled</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold">{formatCurrency(service.price)}</span>
                    <button
                      onClick={() => { setEditService(service); setShowDialog(true); }}
                      className="p-1.5 rounded text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors"
                    >
                      <Edit2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      ))}

      {/* Edit/Add Dialog */}
      {showDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowDialog(false)} />
          <div className="relative bg-[var(--card)] rounded-[var(--radius-lg)] border border-[var(--border)] p-6 w-full max-w-sm shadow-xl">
            <h2 className="text-base font-semibold mb-4">{editService ? "Edit Service" : "Add Service"}</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Service Name</label>
                <input
                  defaultValue={editService?.name || ""}
                  className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Price (₹)</label>
                <input
                  type="number"
                  defaultValue={editService?.price || ""}
                  className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Category</label>
                <select
                  defaultValue={editService?.category || "Upper Body"}
                  className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none"
                >
                  {["Upper Body", "Lower Body", "Formal", "Ethnic", "Alteration"].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <Button variant="outline" size="sm" className="flex-1" onClick={() => setShowDialog(false)}>Cancel</Button>
              <Button variant="accent" size="sm" className="flex-1" onClick={() => {
                toast(editService ? "Service updated." : "Service added.");
                setShowDialog(false);
              }}>
                {editService ? "Update" : "Add Service"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

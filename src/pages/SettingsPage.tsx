import { useState } from "react";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { useToast } from "../components/ui/Toast";

export default function SettingsPage() {
  const { toast } = useToast();
  const [unit, setUnit] = useState<"inch" | "cm">("inch");
  const [theme, setTheme] = useState("light");

  return (
    <div className="p-4 lg:p-6 space-y-5 max-w-[600px]">
      <div>
        <h1 className="text-xl font-bold">Settings</h1>
        <p className="text-sm text-[var(--muted-foreground)]">Application configuration</p>
      </div>

      <Card>
        <h2 className="text-sm font-semibold mb-4">Measurement Settings</h2>
        <div>
          <label className="text-xs font-medium text-[var(--muted-foreground)]">Default Measurement Unit</label>
          <div className="flex gap-2 mt-2">
            {(["inch", "cm"] as const).map((u) => (
              <button
                key={u}
                onClick={() => setUnit(u)}
                className={`flex-1 h-9 text-sm font-medium rounded border transition-colors ${
                  unit === u
                    ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                    : "border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--muted)]"
                }`}
              >
                {u === "inch" ? "Inches (\")" : "Centimeters (cm)"}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-sm font-semibold mb-4">Shop Information</h2>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-[var(--muted-foreground)]">Shop Name</label>
            <input defaultValue="Sarpanch Fashion Fab" className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--muted-foreground)]">Phone</label>
            <input defaultValue="+91 9876500000" className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--muted-foreground)]">Address</label>
            <textarea rows={2} defaultValue="123, Fashion Street, Pune - 411001" className="mt-1 w-full px-3 py-2 rounded border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)] resize-none" />
          </div>
        </div>
        <div className="mt-4">
          <Button variant="accent" size="sm" onClick={() => toast("Settings saved.")}>Save Changes</Button>
        </div>
      </Card>

      <Card>
        <h2 className="text-sm font-semibold mb-4">Order Settings</h2>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-[var(--muted-foreground)]">Default Delivery Days</label>
            <input type="number" defaultValue={7} className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--muted-foreground)]">Order ID Prefix</label>
            <input defaultValue="SFF" className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" />
          </div>
        </div>
      </Card>
    </div>
  );
}

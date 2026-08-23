import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { expenses } from "../data/mock";
import { formatCurrency, formatDate } from "../lib/utils";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import MetricCard from "../components/ui/MetricCard";
import { IndianRupee } from "lucide-react";
import { useToast } from "../components/ui/Toast";

export default function ExpensesPage() {
  const { toast } = useToast();
  const [showDialog, setShowDialog] = useState(false);
  const todayExpenses = expenses.filter((e) => e.date === "2026-08-21").reduce((s, e) => s + e.amount, 0);
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-[800px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Expenses</h1>
        </div>
        <Button variant="accent" size="sm" onClick={() => setShowDialog(true)}>
          <Plus size={14} /> Add Expense
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <MetricCard label="Today's Expenses" value={formatCurrency(todayExpenses)} icon={IndianRupee} />
        <MetricCard label="Month Total" value={formatCurrency(totalExpenses)} icon={IndianRupee} accent />
      </div>

      <Card padding="none">
        <div className="divide-y divide-[var(--border)]">
          {[...expenses].sort((a, b) => b.date.localeCompare(a.date)).map((expense) => (
            <div key={expense.id} className="flex items-center justify-between px-4 py-3">
              <div>
                <div className="text-sm font-medium">{expense.description}</div>
                <div className="text-xs text-[var(--muted-foreground)]">
                  {expense.category} · {formatDate(expense.date)} · by {expense.addedBy}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-red-600">-{formatCurrency(expense.amount)}</span>
                <button className="p-1.5 rounded text-[var(--muted-foreground)] hover:text-red-600 hover:bg-red-50 transition-colors">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {showDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowDialog(false)} />
          <div className="relative bg-[var(--card)] rounded-[var(--radius-lg)] border border-[var(--border)] p-6 w-full max-w-sm shadow-xl">
            <h2 className="text-base font-semibold mb-4">Add Expense</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Category</label>
                <select className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none">
                  {["Rent", "Electricity", "Worker Payment", "Material", "Machine Maintenance", "Transport", "Packaging", "Other"].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Description</label>
                <input className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" />
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--muted-foreground)]">Amount (₹)</label>
                <input type="number" className="mt-1 w-full h-9 px-3 rounded border border-[var(--border)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" />
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <Button variant="outline" size="sm" className="flex-1" onClick={() => setShowDialog(false)}>Cancel</Button>
              <Button variant="accent" size="sm" className="flex-1" onClick={() => { toast("Expense added."); setShowDialog(false); }}>
                Add
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

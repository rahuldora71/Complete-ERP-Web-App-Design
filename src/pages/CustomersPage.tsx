import { useState } from "react";
import { Search, Plus, Phone, ChevronRight, User, AlertCircle } from "lucide-react";
import { customers } from "../data/mock";
import { formatCurrency, formatDateShort } from "../lib/utils";
import Button from "../components/ui/Button";
import { cn } from "../lib/utils";

interface CustomersPageProps {
  onViewCustomer: (customerId: string) => void;
  onCreateCustomer: () => void;
  onCreateOrder: (customerId?: string) => void;
}

export default function CustomersPage({ onViewCustomer, onCreateCustomer, onCreateOrder }: CustomersPageProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "balance" | "pending">("all");

  const filtered = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      c.code.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "balance" && c.balance > 0) ||
      (filter === "pending" && c.balance > 0);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-[1200px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Customers</h1>
          <p className="text-sm text-[var(--muted-foreground)]">{customers.length} total customers</p>
        </div>
        <Button variant="accent" size="sm" onClick={onCreateCustomer}>
          <Plus size={14} />
          New Customer
        </Button>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone, or code..."
            className="w-full h-9 pl-8 pr-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
          />
        </div>
        <div className="flex gap-1.5">
          {(["all", "balance", "pending"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "h-9 px-3 text-xs font-medium rounded border transition-colors capitalize",
                filter === f
                  ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                  : "border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--muted)]"
              )}
            >
              {f === "all" ? "All" : f === "balance" ? "With Balance" : "Pending"}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[var(--muted)] border-b border-[var(--border)]">
              <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Customer</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Code</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Phone</th>
              <th className="text-right px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Orders</th>
              <th className="text-right px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Total Spent</th>
              <th className="text-right px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Balance</th>
              <th className="text-left px-3 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Last Order</th>
              <th className="px-3 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((customer) => (
              <tr
                key={customer.id}
                onClick={() => onViewCustomer(customer.id)}
                className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--muted)] cursor-pointer transition-colors"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-full bg-[var(--primary)] text-white flex items-center justify-center text-xs font-semibold shrink-0">
                      {customer.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium">{customer.name}</div>
                      {customer.email && <div className="text-xs text-[var(--muted-foreground)]">{customer.email}</div>}
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 font-mono text-xs text-[var(--muted-foreground)]">{customer.code}</td>
                <td className="px-3 py-3 text-[var(--muted-foreground)]">{customer.phone}</td>
                <td className="px-3 py-3 text-right">{customer.totalOrders}</td>
                <td className="px-3 py-3 text-right font-medium">{formatCurrency(customer.totalSpent)}</td>
                <td className="px-3 py-3 text-right">
                  {customer.balance > 0 ? (
                    <span className="text-amber-600 font-medium flex items-center justify-end gap-1">
                      <AlertCircle size={12} />
                      {formatCurrency(customer.balance)}
                    </span>
                  ) : (
                    <span className="text-green-600">Clear</span>
                  )}
                </td>
                <td className="px-3 py-3 text-sm text-[var(--muted-foreground)]">
                  {customer.lastOrderDate ? formatDateShort(customer.lastOrderDate) : "—"}
                </td>
                <td className="px-3 py-3">
                  <button
                    onClick={(e) => { e.stopPropagation(); onCreateOrder(customer.id); }}
                    className="text-xs text-[var(--accent)] hover:underline font-medium"
                  >
                    + Order
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <User size={24} className="mx-auto text-[var(--muted-foreground)] mb-2" />
            <p className="text-sm text-[var(--muted-foreground)]">No customers found</p>
          </div>
        )}
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-2">
        {filtered.map((customer) => (
          <button
            key={customer.id}
            onClick={() => onViewCustomer(customer.id)}
            className="w-full bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] p-4 text-left hover:border-[var(--accent)]/30 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-[var(--primary)] text-white flex items-center justify-center text-sm font-semibold">
                  {customer.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-sm">{customer.name}</div>
                  <div className="text-xs text-[var(--muted-foreground)] font-mono">{customer.code}</div>
                </div>
              </div>
              <ChevronRight size={16} className="text-[var(--muted-foreground)] mt-1" />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1 text-[var(--muted-foreground)]">
                <Phone size={12} />
                {customer.phone}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[var(--muted-foreground)]">{customer.totalOrders} orders</span>
                {customer.balance > 0 && (
                  <span className="text-amber-600 font-medium">Due {formatCurrency(customer.balance)}</span>
                )}
              </div>
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-sm text-[var(--muted-foreground)]">No customers found</p>
          </div>
        )}
      </div>
    </div>
  );
}

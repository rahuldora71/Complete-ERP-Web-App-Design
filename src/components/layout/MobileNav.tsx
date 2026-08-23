import { cn } from "../../lib/utils";
import { LayoutDashboard, ClipboardList, Users, Factory, MoreHorizontal, X, Ruler, Scissors, UserCog, CreditCard, BarChart3, Settings, Tag, BookOpen, Wallet, Receipt } from "lucide-react";
import { useState } from "react";
import type { PageId } from "./Sidebar";

const PRIMARY_NAV = [
  { id: "dashboard" as PageId, label: "Home", icon: LayoutDashboard },
  { id: "orders" as PageId, label: "Orders", icon: ClipboardList },
  { id: "customers" as PageId, label: "Customers", icon: Users },
  { id: "production" as PageId, label: "Production", icon: Factory },
];

const MORE_NAV = [
  { id: "measurements" as PageId, label: "Measurements", icon: Ruler },
  { id: "cutting" as PageId, label: "Cutting Queue", icon: Scissors },
  { id: "alterations" as PageId, label: "Alterations", icon: Receipt },
  { id: "workers" as PageId, label: "Workers", icon: UserCog },
  { id: "billing" as PageId, label: "Billing", icon: CreditCard },
  { id: "payments" as PageId, label: "Payments", icon: Wallet },
  { id: "fabric-samples" as PageId, label: "Fabric Samples", icon: BookOpen },
  { id: "reports" as PageId, label: "Reports", icon: BarChart3 },
  { id: "services" as PageId, label: "Services & Pricing", icon: Tag },
  { id: "settings" as PageId, label: "Settings", icon: Settings },
];

interface MobileNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export default function MobileNav({ currentPage, onNavigate }: MobileNavProps) {
  const [moreOpen, setMoreOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMoreOpen(false);
  };

  return (
    <>
      {/* More sheet */}
      {moreOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMoreOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-[var(--card)] border-t border-[var(--border)] rounded-t-2xl p-4 pb-24">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold">More</span>
              <button onClick={() => setMoreOpen(false)}>
                <X size={18} className="text-[var(--muted-foreground)]" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {MORE_NAV.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 p-3 rounded-lg text-xs font-medium transition-colors",
                      currentPage === item.id
                        ? "bg-[var(--accent)]/10 text-[var(--accent)]"
                        : "text-[var(--muted-foreground)] hover:bg-[var(--muted)]"
                    )}
                  >
                    <Icon size={20} />
                    <span className="text-center leading-tight">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-[var(--card)] border-t border-[var(--border)] flex items-center">
        {PRIMARY_NAV.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "flex-1 flex flex-col items-center gap-1 py-2.5 text-[10px] font-medium transition-colors",
                isActive ? "text-[var(--accent)]" : "text-[var(--muted-foreground)]"
              )}
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
        <button
          onClick={() => setMoreOpen(true)}
          className={cn(
            "flex-1 flex flex-col items-center gap-1 py-2.5 text-[10px] font-medium transition-colors",
            moreOpen ? "text-[var(--accent)]" : "text-[var(--muted-foreground)]"
          )}
        >
          <MoreHorizontal size={20} />
          More
        </button>
      </nav>
    </>
  );
}

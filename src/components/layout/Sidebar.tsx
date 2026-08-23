import { cn } from "../../lib/utils";
import {
  LayoutDashboard, Users, ClipboardList, Ruler, Factory,
  Scissors, UserCog, CreditCard, Wallet, BarChart3,
  Settings, Package, ChevronLeft, ChevronRight, Tag,
  Receipt, BookOpen
} from "lucide-react";
import type { Role } from "../../types";

export type PageId =
  | "dashboard" | "customers" | "orders" | "measurements"
  | "production" | "cutting" | "workers" | "alterations"
  | "billing" | "payments" | "reports" | "services"
  | "staff" | "fabric-samples" | "settings" | "expenses";

interface NavItem {
  id: PageId;
  label: string;
  icon: React.ElementType;
  roles: Role[];
  section?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["owner", "manager", "receptionist", "billing"] },
  { id: "customers", label: "Customers", icon: Users, roles: ["owner", "manager", "receptionist", "billing"] },
  { id: "orders", label: "Orders", icon: ClipboardList, roles: ["owner", "manager", "receptionist", "billing"] },
  { id: "measurements", label: "Measurements", icon: Ruler, roles: ["owner", "manager", "receptionist"] },
  { id: "production", label: "Production", icon: Factory, roles: ["owner", "manager"] },
  { id: "cutting", label: "Cutting Queue", icon: Scissors, roles: ["owner", "manager"] },
  { id: "alterations", label: "Alterations", icon: Receipt, roles: ["owner", "manager", "receptionist"] },
  { id: "workers", label: "Workers", icon: UserCog, roles: ["owner", "manager"] },
  { id: "billing", label: "Billing", icon: CreditCard, roles: ["owner", "manager", "billing"] },
  { id: "payments", label: "Payments", icon: Wallet, roles: ["owner", "manager", "billing"] },
  { id: "fabric-samples", label: "Fabric Samples", icon: BookOpen, roles: ["owner", "manager", "receptionist"] },
  { id: "reports", label: "Reports", icon: BarChart3, roles: ["owner", "manager"] },
  { id: "services", label: "Services & Pricing", icon: Tag, roles: ["owner", "manager"] },
  { id: "expenses", label: "Expenses", icon: Package, roles: ["owner", "manager"] },
  { id: "staff", label: "Staff", icon: UserCog, roles: ["owner"] },
  { id: "settings", label: "Settings", icon: Settings, roles: ["owner", "manager"] },
];

interface SidebarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  role: Role;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({ currentPage, onNavigate, role, collapsed, onToggleCollapse }: SidebarProps) {
  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(role));

  return (
    <aside
      className={cn(
        "hidden lg:flex flex-col bg-[var(--sidebar)] text-[var(--sidebar-foreground)] transition-all duration-200 shrink-0 border-r border-white/5 relative",
        collapsed ? "w-14" : "w-56"
      )}
    >
      {/* Logo */}
      <div className={cn("flex items-center gap-3 px-4 py-4 border-b border-white/10", collapsed && "justify-center px-0")}>
        <div className="size-8 rounded-md bg-[var(--accent)] flex items-center justify-center shrink-0">
          <Scissors size={16} className="text-white" />
        </div>
        {!collapsed && (
          <div>
            <div className="text-sm font-bold text-white leading-none">Sarpanch</div>
            <div className="text-[10px] text-white/50 mt-0.5 leading-none">Fashion Fab</div>
          </div>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        <ul className="space-y-0.5">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "w-full flex items-center gap-3 rounded px-3 py-2 text-sm transition-colors",
                    collapsed && "justify-center px-0",
                    isActive
                      ? "bg-white/10 text-white font-medium"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  )}
                >
                  <Icon size={16} className="shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                  {isActive && !collapsed && (
                    <span className="ml-auto size-1.5 rounded-full bg-[var(--accent)]" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Collapse Button */}
      <button
        onClick={onToggleCollapse}
        className="flex items-center justify-center h-10 border-t border-white/10 text-white/40 hover:text-white/80 transition-colors"
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </aside>
  );
}
